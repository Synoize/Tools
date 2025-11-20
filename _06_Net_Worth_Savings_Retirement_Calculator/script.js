// 1. NET WORTH
  function calcNetWorth() {
    const assets = Number(document.getElementById("nwAssets").value);
    const liabilities = Number(document.getElementById("nwLiabilities").value);

    const netWorth = assets - liabilities;
    const res = document.getElementById("nwResult");
    res.classList.remove("hidden");
    res.textContent = `Net Worth: ₹${netWorth.toLocaleString()}`;
  }

  // 2. SAVINGS GOAL
  function calcSavingsGoal() {
    const target = Number(document.getElementById("sgTarget").value);
    const monthly = Number(document.getElementById("sgMonthly").value);
    const rate = Number(document.getElementById("sgRate").value) / 12 / 100;

    let months = 0;
    let balance = 0;

    while (balance < target) {
      balance = balance * (1 + rate) + monthly;
      months++;
    }

    const years = (months / 12).toFixed(1);

    const res = document.getElementById("sgResult");
    res.classList.remove("hidden");
    res.textContent = `You will reach ₹${target.toLocaleString()} in approximately ${years} years (${months} months).`;
  }

  // 3. RETIREMENT CALCULATOR
  function calcRetirement() {
    const age = Number(document.getElementById("rtAge").value);
    const retireAge = Number(document.getElementById("rtRetireAge").value);
    const months = (retireAge - age) * 12;

    const monthly = Number(document.getElementById("rtMonthly").value);
    const rate = Number(document.getElementById("rtRate").value) / 12 / 100;

    let corpus = 0;
    for (let i = 0; i < months; i++) {
      corpus = corpus * (1 + rate) + monthly;
    }

    const res = document.getElementById("rtResult");
    res.classList.remove("hidden");
    res.textContent = `Estimated Retirement Corpus: ₹${Math.round(corpus).toLocaleString()}`;
  }