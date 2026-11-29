/* RateCard — prototype interactions */

/* ---------- live clock ---------- */
function tickClock() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  document.getElementById("clock").textContent = `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}
tickClock();
setInterval(tickClock, 1000);

/* ---------- ledger data ---------- */
const LINES = [
  { no: "08", desc: "PICK & PACK", sub: "1,412 orders × $2.75 base", rate: "$2.75", qty: "1,412", total: "$3,883.00", verdict: "ON-CARD", cls: "st-green", flagged: false },
  { no: "12", desc: "STORAGE (UB)", sub: "8,508 units × $0.055 — card allows $0.045", rate: "$0.055", qty: "8,508", total: "$467.94", verdict: "AGED-STOCK", cls: "st-amber", flagged: true, delta: "+$85.08" },
  { no: "27", desc: "RETURN PROCESSING", sub: "116 returns × $1.70 + $0.90/u", rate: "$2.60", qty: "116", total: "$406.00", verdict: "ON-CARD", cls: "st-green", flagged: false },
  { no: "43", desc: "FRAGILE SURCHARGE", sub: "136 units × $0.60 — card says $0.45", rate: "$0.60", qty: "136", total: "$81.60", verdict: "ABOVE-CARD", cls: "st-red", flagged: true, delta: "+$20.40" },
  { no: "51", desc: "HAZMAT PROCESSING", sub: "not in rate card rev 2026-06-23", rate: "$0.85", qty: "120", total: "$102.00", verdict: "NOT-ON-CARD", cls: "st-red", flagged: true, delta: "$102.00" },
  { no: "63", desc: "DIMENSIONAL SURCHARGE", sub: "duplicate of Oct invoice line 41", rate: "$0.42", qty: "100", total: "$42.00", verdict: "DUP", cls: "st-dim", flagged: true, delta: "$42.00" },
  { no: "77", desc: "CARRIER LABEL FEES", sub: "94 × $0.35 — not in card", rate: "$0.35", qty: "94", total: "$32.90", verdict: "NOT-ON-CARD", cls: "st-red", flagged: true, delta: "$32.90" },
  { no: "88", desc: "CARD FEE (INVOICE)", sub: "3% surcharge — not in card", rate: "3%", qty: "1", total: "$62.07", verdict: "NOT-ON-CARD", cls: "st-red", flagged: true, delta: "$62.07" },
  { no: "90", desc: "IMPLEMENTATION RECURRING", sub: "duplicate of Oct invoice line 79", rate: "$0.20", qty: "105", total: "$21.00", verdict: "DUP", cls: "st-dim", flagged: true, delta: "$21.00" },
];

const body = document.getElementById("ledgerBody");
LINES.forEach((l, i) => {
  const tr = document.createElement("tr");
  if (l.flagged) tr.classList.add("flagged");
  tr.style.animationDelay = `${i * 70}ms`;
  tr.innerHTML = `
    <td class="mono" style="color:var(--dim)">${l.no}</td>
    <td><div class="l-desc">${l.desc}</div><div class="l-sub">${l.sub}</div></td>
    <td class="mono">${l.rate}</td>
    <td class="mono">${l.qty}</td>
    <td class="mono">${l.total}${l.delta ? ` <span class="delta" style="font-size:11px">${l.delta}</span>` : ""}</td>
    <td><span class="stamp ${l.cls}">${l.verdict}</span></td>`;
  body.appendChild(tr);
});

/* ---------- audit run ---------- */
const OVER = 412.37;
let audited = false;

function runAudit() {
  if (audited) return;
  audited = true;
  const btn = document.getElementById("auditBtn");
  btn.disabled = true;
  btn.textContent = "SCANNING…";
  const wrap = document.getElementById("scanwrap");
  const label = document.getElementById("scanlabel");
  const fill = document.getElementById("scanfill");
  wrap.classList.remove("hidden");

  let step = 0;
  const rows = [...body.querySelectorAll("tr")];
  const total = rows.length;

  const stepTimer = setInterval(() => {
    step++;
    label.textContent = `SCANNING LINE ${String(step).padStart(2, "0")} / ${String(total).padStart(2, "0")}…`;
    fill.style.width = `${(step / total) * 100}%`;
    if (step <= total) rows[step - 1].classList.add("shown");
    if (step >= total) {
      clearInterval(stepTimer);
      label.textContent = "AUDIT COMPLETE · 9 LINES · 7 FLAGGED";
      countUp();
      btn.textContent = "AUDITED ✓";
    }
  }, 380);
}
document.getElementById("auditBtn").addEventListener("click", runAudit);

function countUp() {
  const el = document.getElementById("overNum");
  const t0 = performance.now();
  const dur = 1200;
  function frame(t) {
    const k = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - k, 3);
    el.textContent = `$${(OVER * eased).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (k < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* auto-run once in view of ledger */
const io = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) { runAudit(); io.disconnect(); }
}, { threshold: 0.4 });
io.observe(document.getElementById("ledger"));

/* ---------- creep chart ---------- */
(function drawCreep() {
  const you = [31, 32, 33, 34, 37, 41, 44, 46, 49, 52, 55, 58]; // cents per 10k ub, illustrative
  const med = [30, 31, 31, 32, 32, 33, 33, 34, 34, 35, 35, 36];
  const W = 560, H = 200, L = 40, R = 540, T = 30, B = 180;
  const maxV = 65, minV = 25;
  const x = (i) => L + (i / (you.length - 1)) * (R - L);
  const y = (v) => B - ((v - minV) / (maxV - minV)) * (B - T);
  const path = (arr) => arr.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  document.getElementById("creepYou").setAttribute("d", path(you));
  document.getElementById("creepMedian").setAttribute("d", path(med));
  const months = ["FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC", "JAN"];
  const lg = document.getElementById("creepLabels");
  months.forEach((m, i) => {
    if (i % 2) return;
    const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
    t.setAttribute("x", x(i));
    t.setAttribute("y", 196);
    t.setAttribute("text-anchor", "middle");
    t.textContent = m;
    lg.appendChild(t);
  });
  // divergence marker at the start of creep
  const div = document.createElementNS("http://www.w3.org/2000/svg", "text");
  div.setAttribute("x", x(6));
  div.setAttribute("y", y(44) - 8);
  div.setAttribute("text-anchor", "middle");
  div.setAttribute("fill", "#FFB454");
  div.textContent = "DRIFT BEGINS AUG";
  lg.appendChild(div);
})();

/* ---------- dispute pack ---------- */
let disputed = false;
document.getElementById("disputeBtn").addEventListener("click", () => {
  if (disputed) return;
  disputed = true;
  const btn = document.getElementById("disputeBtn");
  btn.textContent = "PACK BUILT ✓";
  btn.disabled = true;
  const doc = document.getElementById("dispute");
  doc.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => {
    const stamp = document.getElementById("stamp");
    const rec = document.getElementById("recResult");
    stamp.textContent = "REFUNDED";
    stamp.classList.add("done");
    rec.textContent = "CREDIT RECEIVED ..... $388.15 OF $412.37 · 6/7 LINES · 11 DAYS";
  }, 900);
});

/* ---------- aged radar ---------- */
document.getElementById("radarBtn").addEventListener("click", function () {
  this.textContent = "WATCHING 1,204 SKUs ✓";
  this.disabled = true;
  this.style.borderColor = "var(--green)";
  this.style.color = "var(--green)";
});
