import {useEffect, useState} from 'react';

function useCurrencyInfo(currency) {
    const [data, setData] = useState({}); // Store fetched currency data

    useEffect(() => {
        const base = (currency || '').toLowerCase();
        if (!base) {
            setData({});
            return;
        }

        fetch(`https://open.er-api.com/v6/latest/${base}`)
            .then((res) => res.json()) // Parse JSON response
            .then((res) => {
                // API returns { result: 'success', base_code: 'USD', rates: { INR: 83.2, ... } }
                const rates = res && res.rates ? res.rates : {};
                // Normalize keys to lowercase to match app usage
                const normalized = Object.keys(rates).reduce((acc, code) => {
                    acc[code.toLowerCase()] = rates[code];
                    return acc;
                }, {});
                setData(normalized);
            })
            .catch(() => setData({}));
    }, [currency]);
    return data;
}

export default useCurrencyInfo; 