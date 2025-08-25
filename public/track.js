const steps = [
  "Opening fridge…",
  "Chopping stuff (watch fingers)",
  "🔥 Sautéing like a pro",
  "Simmering with patience (rare)",
  "Plating with ✨aesthetics✨",
  "Delivering to couch…",
  "Order delivered to YOU. Rate yourself 5⭐"
];
let idx = 0;
function update() {
  const pct = Math.min(100, Math.round((idx / (steps.length - 1)) * 100));
  document.getElementById("progress").style.width = pct + "%";
  document.getElementById("statusText").innerText = "Status: " + steps[idx];
}
function advance() {
  if (idx < steps.length - 1) idx++;
  update();
}
function shuffle() {
  steps.sort(() => Math.random() - 0.5);
  idx = 0;
  update();
}
function encourage() {
  const lines = [
    "Chef energy activated.",
    "You are the delivery partner you want to see in the world.",
    "Michelin stars? More like kitchen scars. Keep going.",
    "Salt bae who? It's you.",
    "If it tastes bad, it's called 'deconstructed'."
  ];
  alert(lines[Math.floor(Math.random()*lines.length)]);
}
update();