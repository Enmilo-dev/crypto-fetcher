import axios from "axios";

export const coingeckoPrice = async ()=> {
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd`;

    try {
        const { data } = await axios.get(url);
        return {
            source: "Coingecko",
            data
        };
    } catch (error) {
        console.warn(`Status code: ${error.message}`);
        throw error;
    }
}
