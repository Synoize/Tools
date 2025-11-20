
function calculateGST() {
  const amount = Number(document.getElementById("amount").value);
  const rate = Number(document.getElementById("taxRate").value);
  const type = document.getElementById("taxType").value;

  let taxAmount = 0;
  let totalAmount = 0;

  if (type === "add") {
    // ADD GST (Normal Calculation)
    taxAmount = (amount * rate) / 100;
    totalAmount = amount + taxAmount;
  } 
  else {
    // REMOVE GST (Reverse GST Calculation)
    totalAmount = amount;
    const baseAmount = amount / (1 + rate / 100);
    taxAmount = totalAmount - baseAmount;
  }

  document.getElementById("summary").classList.remove("hidden");
  document.getElementById("taxAmount").textContent = taxAmount.toFixed(2);
  document.getElementById("totalAmount").textContent = totalAmount.toFixed(2);
}
