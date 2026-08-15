export async function getCoinbyId (id: string) {
        const res = await fetch(`https://api.coingecko.com/api/v3/coins/${id}`,
            {
                method: "GET",
            }
        );
        if (!res.ok) {
            throw new Error("Something went wrong")
        }
        return res.json();
}