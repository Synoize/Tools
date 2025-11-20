// Slab definitions as per official income tax charts (FY/AY may change). Verify against official source when used for filing.
const NEW_REGIME_SLABS = [
  { upTo: 300000, rate: 0 },
  { upTo: 700000, rate: 0.05 },
  { upTo: 1000000, rate: 0.10 },
  { upTo: 1200000, rate: 0.15 },
  { upTo: 1600000, rate: 0.20 },
  { upTo: 2400000, rate: 0.25 },
  { upTo: Infinity, rate: 0.30 }
];

// Old regime slabs (simplified standard resident below 60 years)
const OLD_REGIME_SLABS = [
  { upTo: 250000, rate: 0 },
  { upTo: 500000, rate: 0.05 },
  { upTo: 1000000, rate: 0.20 },
  { upTo: Infinity, rate: 0.30 }
];

function calcTaxFromSlabs(taxable, slabs) {
  let remaining = taxable;
  let tax = 0;
  let lower = 0;
  for (const s of slabs) {
    const slabUpper = s.upTo;
    const slabAmount = Math.max(0, Math.min(remaining, slabUpper - lower));
    if (slabAmount > 0) {
      tax += slabAmount * s.rate;
      remaining -= slabAmount;
    }
    lower = slabUpper;
    if (remaining <= 0) break;
  }
  return tax;
}

function calcSurcharge(taxableIncome, taxBefore) {
  // Surcharge rules (simplified):
  // 50L-1Cr => 10%, 1Cr-2Cr => 15%, 2Cr-5Cr => 25%, >5Cr => 37%
  let surchargeRate = 0;
  if (taxableIncome > 50000000) surchargeRate = 0.37; // >5 crore
  else if (taxableIncome > 20000000) surchargeRate = 0.25; // >2 crore
  else if (taxableIncome > 10000000) surchargeRate = 0.15; // >1 crore
  else if (taxableIncome > 5000000) surchargeRate = 0.10; // >50 lakh
  return taxBefore * surchargeRate;
}

function numberFormat(n) {
  return '₹' + Number(n).toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function calculateTax() {
  const gross = Number(document.getElementById('grossIncome').value) || 0;
  const deductions = Number(document.getElementById('deductions').value) || 0;
  const regime = document.getElementById('regime').value;

  let taxable = gross;
  if (regime === 'old') taxable = Math.max(0, gross - deductions);

  const slabs = regime === 'new' ? NEW_REGIME_SLABS : OLD_REGIME_SLABS;
  const taxBefore = calcTaxFromSlabs(taxable, slabs);

  const surcharge = calcSurcharge(taxable, taxBefore);
  const cess = (taxBefore + surcharge) * 0.04; // 4% health & edu cess
  const totalTax = taxBefore + surcharge + cess;

  document.getElementById('taxable').textContent = numberFormat(taxable);
  document.getElementById('taxBefore').textContent = numberFormat(taxBefore.toFixed(2));
  document.getElementById('surcharge').textContent = numberFormat(surcharge.toFixed(2));
  document.getElementById('cess').textContent = numberFormat(cess.toFixed(2));
  document.getElementById('totalTax').textContent = numberFormat(totalTax.toFixed(2));

  document.getElementById('result').classList.remove('hidden');
}

function resetForm() {
  document.getElementById('grossIncome').value = 1200000;
  document.getElementById('deductions').value = 150000;
  document.getElementById('regime').value = 'new';
  document.getElementById('result').classList.add('hidden');
}
