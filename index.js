const Loginbtn=document.getElementById("Loginbtn");
Loginbtn.addEventListener("click",handllogin);

const signIn=document.getElementById("Signinbtn");
signIn.addEventListener("click",handlregister);

function handllogin(){
    Loginbtn.textContent="loading...";
    setTimeout(()=>{
        window.location.href="/E-walletapp_front/src/View/login.html";
    },2000);
}

function handlregister(){
     signIn.textContent="loading...";
    setTimeout(()=>{
        window.location.href="/E-walletapp_front/src/View/sinscrire.html";
    },2000);

}