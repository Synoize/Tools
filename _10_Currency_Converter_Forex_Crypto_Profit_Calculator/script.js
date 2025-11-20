// Simple Static Conversion Rates (Demo)
// You can replace this with Live API Rates
const rates = {
  "USD": 1,
  "INR": 83,
  "EUR": 0.92,
  "GBP": 0.79
};

// CURRENCY CONVERSION
function convertCurrency() {
  const amount = Number(document.getElementById("curAmount").value);
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;

  const converted = (amount / rates[from]) * rates[to];

  document.getElementById("currencyResult").textContent =
    `${amount} ${from} = ${converted.toFixed(2)} ${to}`;
  document.getElementById("currencyResult").classList.remove("hidden");
}

// FOREX
function calculateForex() {
  const buy = Number(document.getElementById("forexBuy").value);
  const sell = Number(document.getElementById("forexSell").value);
  const units = Number(document.getElementById("forexUnits").value);

  const profit = (sell - buy) * units;

  document.getElementById("forexResult").textContent =
    profit >= 0
      ? `Profit: ₹${profit.toFixed(2)}`
      : `Loss: ₹${profit.toFixed(2)}`;

  document.getElementById("forexResult").classList.remove("hidden");
}

// CRYPTO
function calculateCrypto() {
  const buy = Number(document.getElementById("cryptoBuy").value);
  const sell = Number(document.getElementById("cryptoSell").value);
  const qty = Number(document.getElementById("cryptoQty").value);

  const profit = (sell - buy) * qty;

  document.getElementById("cryptoResult").textContent =
    profit >= 0
      ? `Profit: ₹${profit.toFixed(2)}`
      : `Loss: ₹${profit.toFixed(2)}`;

  document.getElementById("cryptoResult").classList.remove("hidden");
}