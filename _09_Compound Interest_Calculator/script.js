function calculateCI() {
  const P = Number(document.getElementById("principal").value);
  const R = Number(document.getElementById("rate").value) / 100;
  const T = Number(document.getElementById("years").value);
  const n = Number(document.getElementById("frequency").value);

  const amount = P * Math.pow((1 + R / n), (n * T));
  const interest = amount - P;

  document.getElementById("resultBox").classList.remove("hidden");
  document.getElementById("totalAmount").textContent = amount.toFixed(2);
  document.getElementById("interest").textContent = interest.toFixed(2);
}