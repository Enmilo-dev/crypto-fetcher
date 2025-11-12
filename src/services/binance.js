import axios from "axios";

const symbolMap = {
    'BTCUSDT': 'bitcoin',
    'ETHUSDT': 'ethereum',
    'SOLUSDT': 'solana'
}

export const binancePrice = async ()=> {
    const symbols = ["BTCUSDT", "ETHUSDT", "SOLUSDT"];

    try {
        const response = await Promise.all (
            symbols.map(sym=> axios.get(`https://api.binance.com/api/v3/ticker/price?symbol=${sym}`))
        );
        const result = {};
        response.forEach(r=> {
            const { symbol , price } = r.data;
            const name = symbolMap[symbol] || 'unknown';
            result[name] = { usd: parseFloat(price) };
        });
        return {
            source: 'Binance',
            data: result
        }
    } catch (error) {
        console.warn(`Status code: ${error.message}`);
        throw error;
    }
};
