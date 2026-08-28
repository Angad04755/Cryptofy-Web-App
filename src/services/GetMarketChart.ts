export async function getCoinMarketChart (id: string, days: number) {
        const res = await fetch(`https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=${days}`, 
            {
                method: "GET",
            }
        );
        if (!res.ok) {
            throw new Error("Something went wrong")
        }
        return res.json();
}