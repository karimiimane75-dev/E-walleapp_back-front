

const inputmail=document.getElementById("mail");
const inputpassword=document.getElementById("password");
const inputname=document.getElementById("nom");
const confirmerEmail=document.getElementById("confirmerpassword");
const result=document.getElementById("result");
const submitbtn=document.getElementById("submitbtn");

const display=document.getElementById("display");
display.addEventListener("click",changerDisplay);

submitbtn.addEventListener("click",handlsubmit);

function changerDisplay(){
    if(inputpassword.type==="password"){
        inputpassword.type="text";

    }
    else{
         inputpassword.type="password";
    }
}

async function handlsubmit(){    
    result.textContent="Verification...!";
    let email=inputmail.value;
    let password=inputpassword.value;
    let name=inputname.value;
    let confirmer=confirmerEmail.value;
    if(email==="" || password==="" || name==="" || !(confirmer===password)){
        result.textContent="verifier si un champ est vide";
        result.style.color="red";
        return;
    }

    let user={name,email,password};

    try{
        const response=await fetch("http://localhost:3000/Ewallet/signup",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify(user),

        });
        const data= await response.json();
        if(data.success){
            result.textContent=data.message;
            result.style.color="green";
            sessionStorage.setItem("currentUser",JSON.stringify(data.user));
            window.location.href="/E-walletapp_front/src/View/dashboard.html"; 
        }  
        else{
            result.textContent=data.message;
            result.style.color="red";
        }
    }
    catch(error){
        console.log(error);
    }

}
   




