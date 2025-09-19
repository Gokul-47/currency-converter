const selects = document.querySelectorAll('.currency');
    const btn = document.getElementById('btn');
    const inputFrom = document.getElementById('input-from');
    const inputTo = document.getElementById('input-to');

    fetch('https://api.frankfurter.app/currencies')
      .then(res => res.json())
      .then(data => {
        const entries = Object.entries(data);
        for (let i = 0; i < entries.length; i++) {
          let option = `<option value="${entries[i][0]}">${entries[i][0]}</option>`;
          selects[0].innerHTML += option;
          selects[1].innerHTML += option;
        }
      });

    btn.addEventListener('click', () => {
      const fromCurrency = selects[0].value;
      const toCurrency = selects[1].value;
      const amount = inputFrom.value;

      if (fromCurrency === toCurrency) {
        alert('Choose different currencies');
        return;
      }

      convert(fromCurrency, toCurrency, amount);
    });

    function convert(from, to, amount) {
      fetch(`https://api.frankfurter.app/latest?amount=${amount}&from=${from}&to=${to}`)
        .then(res => res.json())
        .then(data => {
          inputTo.value = Object.values(data.rates)[0];
        });
    }