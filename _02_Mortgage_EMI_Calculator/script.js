function calculateMortgage() {
      const P = Number(document.getElementById("loanAmount").value);
      const annualRate = Number(document.getElementById("interestRate").value);
      const years = Number(document.getElementById("tenureYears").value);
      const monthsExtra = Number(document.getElementById("tenureMonths").value);

      const n = years * 12 + monthsExtra;
      const r = annualRate / 12 / 100;

      let EMI = 0;

      if (r === 0) {
        EMI = P / n;
      } else {
        EMI = (P * r * Math.pow(1 + r, n)) /
          (Math.pow(1 + r, n) - 1);
      }

      const totalPayment = EMI * n;
      const totalInterest = totalPayment - P;

      // Summary Output
      document.getElementById("summary").classList.remove("hidden");
      document.getElementById("emi").textContent = EMI.toFixed(2);
      document.getElementById("totalPayment").textContent = totalPayment.toFixed(2);
      document.getElementById("totalInterest").textContent = totalInterest.toFixed(2);
      document.getElementById("totalMonths").textContent = n;

      // Table
      const tableBody = document.getElementById("tableBody");
      tableBody.innerHTML = "";
      let balance = P;

      for (let i = 1; i <= n; i++) {
        const interest = balance * r;
        const principal = EMI - interest;
        balance -= principal;

        tableBody.innerHTML += `
          <tr class='border-b'>
            <td class='p-2'>${i}</td>
            <td class='p-2'>${EMI.toFixed(2)}</td>
            <td class='p-2'>${principal.toFixed(2)}</td>
            <td class='p-2'>${interest.toFixed(2)}</td>
            <td class='p-2'>${Math.max(0, balance).toFixed(2)}</td>
          </tr>
        `;
      }

      document.getElementById("tableSection").classList.remove("hidden");
    }
  