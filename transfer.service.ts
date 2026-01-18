import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import * as path from 'path';

@Injectable()
export class TransferService {
    filePath = path.join(process.cwd(),'src/data', 'data.json');
    
    async transfer(numCompte: string, id: number, amount: number, cardId: string) {
        console.log("=== TRANSFER APPELÉ ===");
        console.log({ numCompte, id, amount, cardId });
        const data = await fs.readFile(this.filePath, 'utf-8');
        const db = JSON.parse(data);
        const exp = db.users.find(u => u.id === id);
        if (!exp)
            return {
                message: "Expéditeur introuvable" 
            };

        const dist = db.users.find(u => u.account.numCompte == numCompte);
        if (!dist) 
            return { 
                message: "Destinataire introuvable"
            };

        const cardexp = exp.cards.find(c => c.id === cardId);
        if (!cardexp) 
            return { 
                message: "Carte introuvable" 
            };

        if (amount <= 0) 
            return { 
                message: "Montant invalide" 
            };
        if (amount > cardexp.solde) 
            return { 
                message: "Solde insuffisant" 
            };

        cardexp.solde -= amount;
        const carteDist = dist.cards[0]; 
        if (!carteDist) {
            return { message: "Carte destinataire introuvable" };
        }

        carteDist.solde += amount;

        dist.transactions.push({
            type: "+",
            description: `Received from ${exp.name}`,
            montant: amount,
            date: new Date(),
        });

        exp.transactions.push({
            type: "-",
            description: `Sent to ${dist.name}`,
            montant: amount,
            date: new Date().toLocaleDateString,
        });
        await fs.writeFile(this.filePath, JSON.stringify(db, null, 2));

        return { 
            message: "Transfert réussi" ,
            user: exp
        };
    }

}



