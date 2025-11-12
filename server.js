import express from "express";
import { binancePrice } from "./src/services/binance.js"
import { coingeckoPrice } from "./src/services/coingecko.js";
import { normalizeData } from "./src/utils/normalizer.js";

const app = express();
const PORT = 3000;

app.get('/prices', async (req, res)=> {
    try {
        const [Binance, Coingecko] = await Promise.all([
            binancePrice(),
            coingeckoPrice()
        ]);

        const normalized = normalizeData([Binance, Coingecko]);
        res.json({
            status: "success",
            fetchedAt: new Date().toISOString(),
            data: normalized
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message
        });
    }
});

app.listen(PORT, ()=> {
    console.log(`Server running on http://localhost:${PORT}`);
});
