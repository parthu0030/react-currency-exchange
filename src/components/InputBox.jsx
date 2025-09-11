import React, { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange, // Callback when amount changes
  onCurrencyChange, // Callback when currency changes
  currencyOptions = [], // Array of currency codes
  selectCurrency = "usd",
  amountDisable = false, // Disable amount input
  currencyDisable = false, // Disable currency select
  className = "",
}) {
  const amountInputId = useId(); // Unique ID for amount input

  return (
    <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}>
      <div className="w-1/2">

        <label
          htmlFor={amountInputId} // Associate label with input
          className="text-black/40 mb-2 inline-block"
        >
          {label}
        </label>

        <input
          id={amountInputId} // Unique ID for input
          className="outline-none w-full bg-transparent py-1.5"
          type="number"
          placeholder="Amount"
          disabled={amountDisable}
          value={amount}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value)) // Check if callback exists before calling
          }
        />
      </div>

      <div className="w-1/2 flex flex-wrap justify-end text-right">
        <p className="text-black/40 mb-2 w-full">Currency Type</p>
        <select
          className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
          value={selectCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          disabled={currencyDisable}
        >
          {currencyOptions.map((currency) => ( // Map through currency options
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
