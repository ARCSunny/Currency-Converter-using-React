const { useState, useMemo } = React;

const exchangeRates = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.78,
  JPY: 156.7,
};

const currencies = Object.keys(exchangeRates);

export function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");

  // Memoize conversions for all target currencies based only on amount and fromCurrency
  const convertedAmounts = useMemo(() => {
    const numericAmount = parseFloat(amount) || 0;
    const amountInUSD = numericAmount / exchangeRates[fromCurrency];

    return currencies.reduce((acc, currency) => {
      acc[currency] = amountInUSD * exchangeRates[currency];
      return acc;
    }, {});
  }, [amount, fromCurrency]);

  const formattedResult = `${convertedAmounts[toCurrency].toFixed(2)} ${toCurrency}`;

  return (
    <div className="converter-card">
      <h1>Currency Converter</h1>

      <div className="field-group">
        <label htmlFor="amount-input">Amount</label>
        <input
          id="amount-input"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="selectors">
        <div className="field-group">
          <label htmlFor="from-currency">From</label>
          <select
            id="from-currency"
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
          >
            {currencies.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="to-currency">To</label>
          <select
            id="to-currency"
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
          >
            {currencies.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="converted-output">{formattedResult}</p>
    </div>
  );
}