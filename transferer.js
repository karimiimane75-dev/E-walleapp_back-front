import { transferer } from "../services/transfererService.js";

const inputmontant=document.getElementById("montant");
const numCompte=document.getElementById("numCompte");
const btnTransf=document.getElementById("btn");

btnTransf.addEventListener("click",handlEnvoyer);
const exp=JSON.parse(sessionStorage.getItem("currentUser"));
const carteChoisieId = sessionStorage.getItem("cartechoisie");


async function handlEnvoyer(){
    let montant=inputmontant.value;
    let compte=numCompte.value;

    if(montant<=0 || compte==="" || compte===exp.compte){
        alert("merci de remplire le formulaire");
        return;
    }

   const result = await transferer(compte, montant, exp.id, carteChoisieId);
   if(result.message === "Transfert réussi"){
        sessionStorage.setItem("currentUser", JSON.stringify(result.user));
        window.location.href = "/E-walletapp_front/src/View/dashboard.html";
    } else {
        alert(result.message);
    }

}



