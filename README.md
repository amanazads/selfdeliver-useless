# SelfDeliver Useless™

> A proudly **useless** food delivery platform where you *order food* and we… give you the **recipe** and tell you to cook & deliver to yourself.  
> Because middlemen are out, **middle-me** is in.

## ✨ Why this exists
- Hackathon asked for creative + comedic. We chose violence (of the funny kind).
- Solves the *very* real problem of paying delivery fees when you already have a kitchen.
- Also a subtle PSA that cooking is a life cheat code.

## 🎥 Demo Video
A short MP4 demo is included in this repo under `demo/selfdeliver-demo.mp4` showing the concept flow (opening the site → ordering → tracking → delivery-to-self).
Video Link - https://drive.google.com/drive/folders/1QBnXtLESoksFdbEebm2vLXsq-LmTBhny

## 🚀 Features
- **Order → Recipe**: Type any supported dish and instantly get ingredients, steps, and tips.
- **Delivery ETA** = your **cooking time**. Surge pricing depends on your mood.
- **Live Tracking**: Progress bar from “Opening fridge…” to “Delivering to couch”. GPS says destination: **kitchen**.
- **Motivation Button**: Quotes that increase flavor by 7% (unpeer-reviewed).
- **API**: `GET /api/recipe?dish=butter%20chicken` returns JSON.

## 🛠 Tech
- Node.js + Express + EJS
- Zero database. Infinite delusion.
- Works locally. Deploy anywhere that tolerates nonsense.

## 🧪 Quick Start

```bash
git clone https://github.com/YOUR-USERNAME/selfdeliver-useless.git
cd selfdeliver-useless
npm install
npm start
# open http://localhost:3000
```

## 📦 Endpoints
- `GET /` – Home
- `GET /menu` – Browse supported dishes
- `POST /order` – Submit a dish (spice & effort tweak the ETA joke)
- `GET /track?dish=...` – Track your “delivery”
- `GET /api/recipe?dish=...` – JSON recipe for machines that also want to cook

## 🧂 Add your own dishes
Edit `data/recipes.json` and follow the schema:
```json
{
  "dish name in lowercase": {
    "time": 25,
    "ingredients": ["..."],
    "steps": ["..."],
    "tips": ["..."]
  }
}
```

## 🧠 Pitch (README TL;DR)
**SelfDeliver Useless™** eliminates delivery partners by promoting **DIY logistics**. Users pay 0 for delivery and 100 in effort. Our *unit economics* are flawless because we refuse to do anything. **Growth hack**: every happy stomach becomes a brand ambassador when they realize they fed themselves.

## 🧑‍🍳 Screens
- Home: order form with featured dishes.
- Order: recipe details + motivation.
- Track: progress bar that advances as you cook.

## 🤝 Contributing
PRs that increase comedic value get merged faster. Add more silly features like:
- Surge fees based on how dramatic the user is
- Kitchen-ETA based on slipper friction
- “Order again” that just reloads the same page

## 📜 License
MIT. Do whatever, just don’t accidentally become useful.

---
Made with ❤️ and a smoking pan.
