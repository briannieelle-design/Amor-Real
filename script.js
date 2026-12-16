
const canvas = document.getElementById("roseCanvas");
const ctx = canvas.getContext("2d");

let W, H;
let particles = [];

function resizeRose() {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

  W = rect.width;
  H = rect.height;

  canvas.width = W * dpr;
  canvas.height = H * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeRose();
window.addEventListener("resize", resizeRose);

// CREAR PARTICULAS DE LA ROSA

function createRose() {
  particles = [];

  for (let layer = 0; layer < 3; layer++) {
    const count = layer === 0 ? 8 : 10;

    for (let petal = 0; petal < count; petal++) {
      const angle = (Math.PI * 2 * petal) / count
        + layer * 0.24;

      for (let i = 0; i < 95; i++) {
        const t = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random());

        const length = layer === 0 ? 31 : 39;
        const width = layer === 0 ? 19 : 23;

        particles.push({
          x: Math.cos(t) * width * r,
          y: Math.sin(t) * length * r - 28,
          angle,
          layer,
          size: 0.7 + Math.random() * 1.5,
          alpha: 0.4 + Math.random() * 0.6,
          phase: Math.random() * 6
        });
      }
    }
  }
}

createRose();

// DIBUJAR LA ROSA

function drawRose(time) {
  ctx.clearRect(0, 0, W, H);

  const cx = W / 2;
  const cy = 105;

  const movement = Math.sin(time * 0.0007) * 0.035;

  // Brillo ambiental
  const ambient = ctx.createRadialGradient(
    cx, cy, 5, cx, cy, 115
  );

  ambient.addColorStop(0, "rgba(31,180,100,.15)");
  ambient.addColorStop(1, "rgba(0,0,0,0)");

  ctx.fillStyle = ambient;
  ctx.fillRect(0, 0, W, H);

  // Tallo
  const stemGradient = ctx.createLinearGradient(
    cx - 5, 0, cx + 5, 0
  );

  stemGradient.addColorStop(0, "#073c27");
  stemGradient.addColorStop(.5, "#75e8a1");
  stemGradient.addColorStop(1, "#07512d");

  ctx.save();
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.strokeStyle = stemGradient;
  ctx.shadowColor = "#38d783";
  ctx.shadowBlur = 13;

  ctx.beginPath();
  ctx.moveTo(cx, 145);
  ctx.quadraticCurveTo(cx - 7, 220, cx + 2, 285);
  ctx.stroke();
  ctx.restore();

  // Hojas
  function drawLeaf(x, y, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    ctx.fillStyle = "#258653";
    ctx.shadowColor = "#5de99c";
    ctx.shadowBlur = 13;

    ctx.beginPath();
    ctx.ellipse(0, 0, 30, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(175,255,190,.6)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-25, 0);
    ctx.lineTo(25, 0);
    ctx.stroke();

    ctx.restore();
  }

  drawLeaf(cx - 18, 220, -.5);
  drawLeaf(cx + 19, 245, .5);

  // Pétalos luminosos
  for (const p of particles) {
    const a = p.angle + movement;

    const x = cx + p.x * Math.cos(a)
      - p.y * Math.sin(a);

    const y = cy + p.x * Math.sin(a)
      + p.y * Math.cos(a);

    const pulse = .65 +
      Math.sin(time * .002 + p.phase) * .35;

    const colors = [
      [180, 255, 195],
      [85, 235, 145],
      [30, 170, 95]
    ];

    const color = colors[p.layer];

    ctx.beginPath();
    ctx.arc(x, y, p.size, 0, Math.PI * 2);

    ctx.fillStyle =
      `rgba(${color[0]},${color[1]},${color[2]},${p.alpha * pulse})`;

    ctx.shadowColor = "#54f5a0";
    ctx.shadowBlur = 8;
    ctx.fill();
  }

  // Centro luminoso
  const center = ctx.createRadialGradient(
    cx, cy, 1, cx, cy, 28
  );

  center.addColorStop(0, "#ffffff");
  center.addColorStop(.25, "#baffc9");
  center.addColorStop(.65, "#48d982");
  center.addColorStop(1, "rgba(22,140,75,0)");

  ctx.fillStyle = center;
  ctx.beginPath();
  ctx.arc(cx, cy, 28, 0, Math.PI * 2);
  ctx.fill();

  requestAnimationFrame(drawRose);
}

requestAnimationFrame(drawRose);

// ESTRELLAS INTERACTIVAS

const stars = document.getElementById("stars");

const messages = [
  "Eres una estrella especial. 💚",
  "Qué bonito coincidir contigo.",
  "Hay recuerdos que siempre brillan.",
  "Este pequeño universo tiene tu nombre.",
  "Un deseo bonito para ti.",
  "Gracias por tantos momentos especiales.",
  "Siempre hay algo bonito que recordar."
];

for (let i = 0; i < 55; i++) {
  const star = document.createElement("span");

  star.className = "star";

  const size = 2 + Math.random() * 3;

  star.style.width = size + "px";
  star.style.height = size + "px";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 3 + "s";

  star.addEventListener("click", () => {
    const index = Math.floor(Math.random() * messages.length);

    document.getElementById("starMessage").textContent =
      messages[index];
  });

  stars.appendChild(star);
}

// CAMBIAR DE ESCENAS

function showScene(sceneId) {
  document.querySelectorAll(".scene").forEach(scene => {
    scene.classList.remove("active");
  });

  document.getElementById(sceneId).classList.add("active");
}

// ABRIR LA CARTA

function openLetter() {
  document.getElementById("letterText").classList.toggle("open");
}
