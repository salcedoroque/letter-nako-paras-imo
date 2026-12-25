const $ = id => document.getElementById(id);
let data = {
  to: "Anamae",
  from: "Roque",
  body: "Merry Christmas!\n\nI wish I could say this while holding your hand. Instead, I am sending it across all the miles between us, hoping it reaches you like a warm hug.\n\nChristmas feels different when you are far away. I see the lights and hear the songs, and I keep thinking how much brighter they would be if you were beside me. There are moments when I want to tell you something small, and I wish I could just turn and find you there.\n\nDistance is not easy. I miss your face without a screen in between, your laugh without a weak signal, and the quiet moments when we would not need to say anything. But every late-night call, every message and every “I miss you” reminds me that you are worth the wait.\n\nThank you for trusting me even when we are apart, and for choosing us on the days when it is hard. I choose you too.\n\nSo tonight, when you see the Christmas lights, remember that someone far away is thinking of you. One day there will be no more goodbyes on a screen and no more counting the days. Until then, keep your heart warm, take good care of yourself, and save a hug for me.\n\nMiles may separate us, but they cannot change how much I love you."
};

let timer;
$("date").textContent = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

let n = 0;
["w1","w2"].forEach(id => {
  $(id).innerHTML = [...$(id).textContent].map(ch => `<i style="animation-delay:${n++ * .08}s,1.8s">${ch}</i>`).join("");
});
for (let i = 0; i < 40; i++) {
  const s = document.createElement("span"), a = i / 40 * Math.PI * 2, d = 25 + Math.random() * 30;
  s.className = "spark"; s.textContent = i % 2 ? "✦" : "❄";
  s.style.setProperty("--x", Math.cos(a) * d + "vmax");
  s.style.setProperty("--y", Math.sin(a) * d + "vmax");
  $("intro").append(s);
}
function endIntro(){
  $("intro").classList.add("done");
  setTimeout(() => $("intro").hidden = true, 800);
}
$("intro").onclick = endIntro;
setTimeout(endIntro, 4500);
function show(id){ ["gift","scene","cover","letter"].forEach(s => $(s).hidden = s !== id); }

function typeLetter(){
  clearInterval(timer);
  $("to").textContent = data.to;
  $("from").textContent = data.from;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { $("body").textContent = data.body; return; }
  let i = 0;
  timer = setInterval(() => {
    $("body").textContent = data.body.slice(0, ++i);
    if (i >= data.body.length) clearInterval(timer);
  }, 20);
}

$("env").onclick = () => {
  $("env").classList.add("open");
  setTimeout(() => { show("letter"); typeLetter(); }, 800);
};
$("close").onclick = () => { clearInterval(timer); $("env").classList.remove("open"); show("cover"); };

const c = $("snow"), x = c.getContext("2d");
const flakes = Array.from({length: 90}, () => ({x: Math.random(), y: Math.random(), r: Math.random()*2.5+1}));
function draw(){
  c.width = innerWidth; c.height = innerHeight;
  const t = performance.now() / 700;
  for (let i = 0; i < 70; i++) {
    x.fillStyle = `rgba(255,230,160,${.35 + .35 * Math.sin(t + i * 1.7)})`;
    x.fillRect((i * 137.5) % c.width, (i * 89.3) % (c.height * .7), 2, 2);
  }
  x.fillStyle = "rgba(238,246,255,.75)";
  for (const f of flakes) {
    f.y = (f.y + f.r * .0006) % 1;
    x.beginPath();
    x.arc(f.x*c.width + Math.sin(f.y*12)*10, f.y*c.height, f.r, 0, 7);
    x.fill();
  }
  requestAnimationFrame(draw);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) draw();

const colors = ["#ff5964","#f0c56a","#5fd38d","#6ec6ff"];
for (let i = 0; i < 14; i++) {
  const b = document.createElement("b");
  b.style.setProperty("--c", colors[i % 4]);
  b.style.animationDelay = (i % 4) * .35 + "s";
  document.querySelector(".lights").append(b);
}
function pop(px, py, count, spread){
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "pop"; s.textContent = ["♥","✦","❄"][i % 3];
    s.style.cssText = `left:${px}px;top:${py}px;color:${colors[i % 4]};font-size:${14 + Math.random() * 16}px`;
    s.style.setProperty("--x", (Math.random() - .5) * spread + "px");
    s.style.setProperty("--y", (Math.random() - .7) * spread + "px");
    document.body.append(s);
    setTimeout(() => s.remove(), 1800);
  }
}
addEventListener("pointerdown", e => pop(e.clientX, e.clientY, 6, 120));
$("env").addEventListener("click", () => pop(innerWidth / 2, innerHeight / 2, 45, 600));

// Jingle Bells (public domain), played with the Web Audio API
const E=330, F=349, G=392, C=262, D=294;
const tune = [[E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1.5],[D,.5],[E,4],[F,1],[F,1],[F,1.5],[F,.5],[F,1],[E,1],[E,1],[E,.5],[E,.5],[E,1],[D,1],[D,1],[E,1],[D,2],[G,2]];
let audio, loop;
function playTune(){
  let at = audio.currentTime + .1;
  for (const [freq, beats] of tune) {
    const o = audio.createOscillator(), g = audio.createGain(), len = beats * .28;
    o.type = "triangle"; o.frequency.value = freq * 2;
    g.gain.setValueAtTime(.12, at);
    g.gain.exponentialRampToValueAtTime(.001, at + len);
    o.connect(g).connect(audio.destination);
    o.start(at); o.stop(at + len);
    at += len;
  }
  loop = setTimeout(playTune, (at - audio.currentTime + .6) * 1000);
}
$("music").onclick = () => {
  const on = !audio;
  if (on) { audio = new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); playTune(); }
  else { clearTimeout(loop); audio.close(); audio = null; }
  $("music").textContent = on ? "Stop music" : "Play music";
  $("music").setAttribute("aria-pressed", on);
};
$("box").onclick = () => {
  $("box").classList.add("opened");
  pop(innerWidth / 2, innerHeight / 2, 50, 600);
  setTimeout(() => show("scene"), 900);
};
$("next").onclick = () => show("cover");