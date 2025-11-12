export const normalizeData = (results)=> {
    const combined = {};

    results.forEach(({ source, data }) => {
        if (!data) return;
        Object.keys(data).forEach((coin)=> {
            if (!combined[coin]) combined[coin] = {};
            combined[coin][source] = data[coin].usd;
        });
    });

    for (const coin in combined) {
        const prices = Object.values(combined[coin]);
        const avg = prices.reduce((a, b) => a+b, 0)/prices.length;
        combined[coin].average = parseFloat(avg.toFixed(2));
    }
    return combined;
}
