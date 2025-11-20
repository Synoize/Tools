
function calcFD() {
  const P = Number(document.getElementById("fdAmount").value);
  const r = Number(document.getElementById("fdRate").value) / 100;
  const t = Number(document.getElementById("fdYears").value);
  const n = Number(document.getElementById("fdComp").value);

  const maturity = P * Math.pow(1 + r / n, n * t);
  const interest = maturity - P;

  document.getElementById("fdResult").classList.remove("hidden");
  document.getElementById("fdMaturity").textContent = maturity.toFixed(2);
  document.getElementById("fdInterest").textContent = interest.toFixed(2);
}

function calcRD() {
  const A = Number(document.getElementById("rdAmount").value);
  const r = Number(document.getElementById("rdRate").value) / 100 / 12;
  const n = Number(document.getElementById("rdMonths").value);

  let maturity = 0;
  for (let i = 1; i <= n; i++) {
    maturity += A * Math.pow(1 + r, n - i + 1);
  }

  const invested = A * n;
  const interest = maturity - invested;

  document.getElementById("rdResult").classList.remove("hidden");
  document.getElementById("rdMaturity").textContent = maturity.toFixed(2);
  document.getElementById("rdInterest").textContent = interest.toFixed(2);
}