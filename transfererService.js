export async function transferer(numCompte, amount, userId, cardIdExp) {
    try {
        const response = await fetch('http://localhost:3000/Ewallet/transfer', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                numCompte: numCompte,
                id: userId,     
                amount: Number(amount),
                cardIdExp: cardIdExp,
            })
        });
        const data = await response.json();
        if (!response.ok){
            console.log(data.message)
        }
        return data;
    } 
    catch (error) {
       console.log(error);
    }
}
