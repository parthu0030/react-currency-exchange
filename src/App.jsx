import { useState, useEffect } from "react";
import { InputBox } from "./components";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from); // Fetch currency data based on 'from' currency

  const options = Object.keys(currencyInfo || {}); // Get currency options from fetched data

  const swap = () => {
    const prevFrom = from;
    const prevTo = to;
    const prevAmount = amount;
    const prevConverted = convertedAmount;
    setFrom(prevTo);
    setTo(prevFrom);
    setAmount(prevConverted);
    setConvertedAmount(prevAmount);
  };

  const convert = () => {
    // Convert amount based on selected currencies
    const rateMap = currencyInfo || {};
    const rate = rateMap[(to || '').toLowerCase()];
    setConvertedAmount(rate ? amount * rate : 0); // Use fetched rate for conversion
  };

  useEffect(() => {
    const rateMap = currencyInfo || {};
    const rate = rateMap[(to || '').toLowerCase()];
    setConvertedAmount(rate ? amount * rate : 0);
  }, [amount, to, currencyInfo]);

  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat bg-center"
      style={{
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
      }}
    >
      <div className="w-full">
        <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30 shadow-lg">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert(); // Call convert function on form submission
            }}
          >
            <div className="w-full mb-1">
              <InputBox
                label="From"
                amount={amount} // Amount input by user
                currencyOptions={options} // Currency options for selection
                onCurrencyChange={(currency) => setFrom((currency || '').toLowerCase())} // Update 'from' currency
                selectCurrency={from}
                onAmountChange={(amount) => setAmount(amount)} // Update amount state
              />
            </div>
            <div className="relative w-full h-0.5">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 hover:bg-blue-700 transition duration-300 text-white px-2 py-0.5 shadow-md"
                onClick={swap} // Swap 'from' and 'to' currencies
              >
                swap
              </button>
            </div>

            <div className="w-full mt-1 mb-4">
              <InputBox
                label="To"
                amount={convertedAmount} // Display converted amount
                currencyOptions={options} // Currency options for selection
                onCurrencyChange={(currency) => setTo((currency || '').toLowerCase())} // Update 'to' currency
                selectCurrency={to}
                amountDisable // Disable amount input for 'to' box
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 transition duration-300 text-white px-4 py-3 rounded-lg shadow-md"
            >
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
