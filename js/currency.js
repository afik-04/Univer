document.addEventListener('DOMContentLoaded', () => {
    // Free exchange rate API (no key required)
    // We get rates relative to USD, then compute TJS cross-rates
    const API_URL = 'https://open.er-api.com/v6/latest/USD';

    async function fetchCurrency() {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error('Currency API error');
            const data = await response.json();

            const rates = data.rates;
            // TJS per 1 USD
            const tjsPerUsd = rates.TJS || 10.95;
            // TJS per 1 EUR = (TJS/USD) / (EUR/USD) = TJS/USD * USD/EUR
            const tjsPerEur = tjsPerUsd / (rates.EUR || 0.92);
            // TJS per 1 RUB = (TJS/USD) / (RUB/USD) = TJS/USD * USD/RUB
            const tjsPerRub = tjsPerUsd / (rates.RUB || 96);

            const rateMap = {
                'USD': tjsPerUsd.toFixed(4),
                'EUR': tjsPerEur.toFixed(4),
                'RUB': tjsPerRub.toFixed(4)
            };

            // Update the DOM
            const currencyItems = document.querySelectorAll('.currency-item');
            currencyItems.forEach(item => {
                const codeEl = item.querySelector('.currency-code');
                const valEl = item.querySelector('.currency-val');
                if (!codeEl || !valEl) return;

                const code = codeEl.innerText.trim();
                if (rateMap[code]) {
                    valEl.innerText = rateMap[code];
                }
            });

        } catch (error) {
            console.error('Failed to fetch currency rates:', error);
            // Keep default placeholder values visible
        }
    }

    fetchCurrency();

    // Refresh every hour
    setInterval(fetchCurrency, 60 * 60 * 1000);
});
