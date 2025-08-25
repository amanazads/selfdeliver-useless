import express from "express";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(morgan("dev"));
app.use(express.static(path.join(__dirname, "public")));

// load recipes
const recipesPath = path.join(__dirname, "data", "recipes.json");
const recipes = JSON.parse(fs.readFileSync(recipesPath, "utf-8"));

// helpers
function pickDish(name) {
  if (!name) return null;
  const key = name.trim().toLowerCase();
  if (recipes[key]) return { key, recipe: recipes[key] };
  // try fuzzy: find dish that includes the key
  const foundKey = Object.keys(recipes).find(k => k.includes(key));
  if (foundKey) return { key: foundKey, recipe: recipes[foundKey] };
  return null;
}

app.get("/", (req, res) => {
  res.render("index", { featured: Object.keys(recipes).slice(0, 6) });
});

app.get("/menu", (req, res) => {
  res.render("menu", { dishes: Object.keys(recipes) });
});

app.get("/api/recipe", (req, res) => {
  const dish = req.query.dish || "";
  const match = pickDish(dish);
  if (!match) return res.status(404).json({ error: "We can't find that dish, but we believe in you. Improvise!" });
  res.json({ dish: match.key, ...match.recipe });
});

app.post("/order", (req, res) => {
  const dish = req.body.dish || "";
  const spice = req.body.spice || "medium";
  const effort = req.body.effort || "normal"; // determines ETA jokes

  const match = pickDish(dish);
  if (!match) return res.status(404).render("notfound", { query: dish });

  // comedic ETA logic
  const base = match.recipe.time || 25;
  let eta = base;
  if (spice === "mild") eta -= 2;
  if (spice === "spicy") eta += 3;
  if (effort === "lazy") eta += 10;
  if (effort === "tryhard") eta -= 5;
  if (eta < 5) eta = 5;

  res.render("order", {
    dish: match.key,
    details: match.recipe,
    spice,
    effort,
    eta
  });
});

app.get("/track", (req, res) => {
  const dish = req.query.dish || "mystery-dish";
  res.render("track", { dish });
});

// 404
app.use((req, res) => {
  res.status(404).render("notfound", { query: req.url });
});

app.listen(PORT, () => {
  console.log(`SelfDeliver Useless™ running at http://localhost:${PORT}`);
});