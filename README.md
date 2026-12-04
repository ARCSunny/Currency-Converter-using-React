# Currency Converter

A simple, responsive currency converter built with **React**. Users can
enter an amount, choose a source currency and a target currency, and
view the converted result instantly.

## Features

-   Convert between USD, EUR, GBP, and JPY.
-   Select the source and target currencies from dropdown menus.
-   Update the amount and see the result automatically.
-   Display the converted value rounded to two decimal places.
-   Use React's `useState` hook to manage input and selection state.
-   Use React's `useMemo` hook to calculate conversions when the amount
    or source currency changes.
-   Responsive, centered card layout with a dark theme.

## Technologies Used

-   **React 18** -- UI components and state management.
-   **JavaScript (ES6+)** -- conversion logic.
-   **HTML5** -- page structure.
-   **CSS3** -- styling and layout.
-   **Babel Standalone** -- JSX transformation in the browser.

## Project Structure

``` text
.
├── index.html    # HTML entry point; loads React, ReactDOM, and Babel
├── index.jsx     # CurrencyConverter component and conversion logic
└── styles.css    # Application styling
```

## Supported Currencies

The converter currently uses the following predefined rates:

  Currency     Rate relative to USD
  ---------- ----------------------
  USD                          1.00
  EUR                          0.92
  GBP                          0.78
  JPY                        156.70

**Note:** These are fixed sample exchange rates defined in `index.jsx`,
not live market rates. The application does not fetch current exchange
rates from an external API.

## How It Works

1.  The user enters an amount and selects the source and target
    currencies.
2.  The app converts the entered amount into its USD equivalent using
    the source currency's predefined rate.
3.  It multiplies that USD equivalent by the target currency's rate.
4.  The result is formatted to two decimal places and displayed with the
    target currency code.
