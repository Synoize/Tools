function numberFormat(n) {
  return '₹' + Number(n).toLocaleString(undefined, {maximumFractionDigits:2});
}

function calculateSIP() {
  const monthly = Number(document.getElementById('monthly').value) || 0;
  const lumpsum = Number(document.getElementById('lumpsum').value) || 0;
  const annual = Number(document.getElementById('rate').value) || 0;
  const years = Number(document.getElementById('years').value) || 0;
  const timing = document.getElementById('timing').value; // 'end' or 'start'

  if (years <= 0 || (monthly <=0 && lumpsum <=0)) {
    alert('Please enter a valid tenure and at least one of monthly or lumpsum amounts.');
    return;
  }

  const months = years * 12;
  const monthlyRate = annual / 12 / 100;

  // Future value of lump sum with monthly compounding
  const fvLumpsum = lumpsum * Math.pow(1 + monthlyRate, months);

  // Future value of series (SIP)
  // For contributions at period end (ordinary annuity): FV = C * ( ( (1+r)^n -1 ) / r )
  // For contributions at period start (annuity due): multiply by (1+r)

  let fvSIP = 0;
  if (monthly > 0) {
    if (monthlyRate === 0) {
      fvSIP = monthly * months;
    } else {
      const factor = (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
      fvSIP = monthly * factor * (timing === 'start' ? (1 + monthlyRate) : 1);
    }
  }

  const futureValue = fvLumpsum + fvSIP;
  const invested = lumpsum + (monthly * months);
  const gain = futureValue - invested;

  // CAGR calculation: (FV / invested)^(1/years) - 1
  let cagr = 0;
  if (invested > 0 && years > 0) {
    cagr = Math.pow(futureValue / invested, 1 / years) - 1;
  }

  // Update UI
  document.getElementById('invested').textContent = numberFormat(invested.toFixed(2));
  document.getElementById('futureValue').textContent = numberFormat(futureValue.toFixed(2));
  document.getElementById('gain').textContent = numberFormat(gain.toFixed(2));
  document.getElementById('cagr').textContent = (cagr * 100).toFixed(2) + '%';
  document.getElementById('results').classList.remove('hidden');

  // Yearly snapshot
  const yearlyBody = document.getElementById('yearlyBody');
  yearlyBody.innerHTML = '';

  let balance = lumpsum;
  for (let y = 1; y <= years; y++) {
    // simulate month by month to get precise year-end value
    for (let m = 1; m <= 12; m++) {
      // contribution timing: start -> contribution before growth; end -> after growth
      if (timing === 'start') {
        balance += monthly;
        balance *= (1 + monthlyRate);
      } else {
        balance *= (1 + monthlyRate);
        balance += monthly;
      }
    }

    const investedTill = lumpsum + monthly * (y * 12);
    const gainYear = balance - investedTill;

    yearlyBody.innerHTML += `\n      <tr class="border-t">\n        <td class="p-2">${y}</td>\n        <td class="p-2">${numberFormat(investedTill.toFixed(2))}</td>\n        <td class="p-2">${numberFormat(balance.toFixed(2))}</td>\n        <td class="p-2">${numberFormat(gainYear.toFixed(2))}</td>\n      </tr>`;
  }
}

function resetForm() {
  document.getElementById('monthly').value = 5000;
  document.getElementById('lumpsum').value = 0;
  document.getElementById('rate').value = 12;
  document.getElementById('years').value = 10;
  document.getElementById('timing').value = 'end';
  document.getElementById('results').classList.add('hidden');
  document.getElementById('yearlyBody').innerHTML = '';
}

function downloadCSV() {
  const rows = [];
  const headers = ['Year', 'Invested', 'Value', 'Gain'];
  rows.push(headers.join(','));
  const trs = document.querySelectorAll('#yearlyBody tr');
  trs.forEach(tr => {
    const cols = Array.from(tr.querySelectorAll('td')).map(td => td.textContent.replace(/₹|,/g, ''));
    rows.push(cols.join(','));
  });

  const csv = rows.join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'sip_yearly_snapshot.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function copySummary() {
  const invested = document.getElementById('invested').textContent;
  const fv = document.getElementById('futureValue').textContent;
  const gain = document.getElementById('gain').textContent;
  const cagr = document.getElementById('cagr').textContent;
  const text = `Invested: ${invested}\nFuture Value: ${fv}\nGain: ${gain}\nCAGR: ${cagr}`;
  navigator.clipboard.writeText(text).then(() => alert('Summary copied to clipboard'));
}