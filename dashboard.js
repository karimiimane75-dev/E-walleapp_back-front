const welcomeMessage=document.getElementById("welcome_message");
const balance=document.getElementById("balance");
const Transactions=document.getElementById("transactions");
const typeTrans=document.getElementById("typeTrans");
const currentUser=JSON.parse(sessionStorage.getItem("currentUser"));
const selectCarte=document.getElementById("typeCarte");

welcomeMessage.textContent="Bienvenue "+currentUser.name;
const carte = currentUser.cards.find(c => c.id === selectCarte.value);
balance.textContent = carte ? carte.solde + " MAD" : "0 MAD";

typeTrans.addEventListener("change", hadlechange);


function affichertransactions(t){
t.forEach(item => {
    const tr = document.createElement("tr");
       tr.innerHTML =
           `
                     <td >${item.date}</td>
                     <td >${item.description}</td>
                     <td >${item.type}</td>
                     <td >${item.montant}</td>
           `
        Transactions.appendChild(tr);
  });      
}

function hadlechange(){
    Transactions.innerText = "";
    if(typeTrans.value==="Sortie"){
        let listetransactions=currentUser.transactions.filter(u=>u.type==="-");
         affichertransactions(listetransactions);
         return ;
    }

     Transactions.innerText = "";
    if(typeTrans.value==="Entrer"){
         let listetransactions=currentUser.transactions.filter(u=>u.type==="+");
         affichertransactions(listetransactions);
         return ;
    }

     Transactions.innerText = "";
    if(typeTrans.value==="Tous"){
         affichertransactions(currentUser.transactions);
         return ;
    }
}


const btntransferer=document.getElementById("transferer");
const btnpayer=document.getElementById("payer");
const btnrecharger=document.getElementById("recharger");

btntransferer.addEventListener("click",Transferer);
btnrecharger.addEventListener("click",Recharger);
btnpayer.addEventListener("click",Payer);

function Transferer(){
     if(selectCarte.value ===""){
        alert("choisi tout d'abord une carte !");
        return
    }
    const carteChoisit = selectCarte.value ;
    sessionStorage.setItem("cartechoisie",carteChoisit);
    window.location.href="/E-walletapp_front/src/View/transferer.html";
}

function Recharger(){
   
    if(selectCarte.value ===""){
        alert("choisi tout d'abord une carte !");
        return
    }
    const carteChoisit = selectCarte.value ;
    sessionStorage.setItem("cartechoisie",carteChoisit);
    window.location.href = "/E-walletapp_front/src/View/recharger.html";

}

function Payer(){
     if(selectCarte.value ===""){
        alert("choisi tout d'abord une carte !");
        return
    }
    const carteChoisit = selectCarte.value ;
    sessionStorage.setItem("cartechoisie",carteChoisit);
    window.location.href="/E-walletapp_front/src/View/payer.html";
}



if (currentUser.cards && currentUser.cards.length > 0) {
    const mode=document.getElementById("mode");
    mode.innerHTML = "";
    currentUser.cards.forEach(carte => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${carte.id}</td>
            <td>${carte.type}</td>
            <td>${carte.numero}</td>
            <td>${carte.solde}</td>
        `;
        mode.appendChild(tr);
    });


}

currentUser.cards.forEach(carte=>{
    const option = document.createElement("option");
    option.innerHTML = `<option>${carte.type}`
    option.value = carte.id;
    selectCarte.appendChild(option)

})

