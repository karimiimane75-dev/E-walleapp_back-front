const inputmail=document.getElementById("mail");
const inputpassword=document.getElementById("password");
const result=document.getElementById("result");
const submitbtn=document.getElementById("submitbtn");

const display=document.getElementById("display");
display.addEventListener("click",changerDisplay);

submitbtn.addEventListener("click",handlsubmit);

async function handlsubmit(){    
    result.textContent="Verification...!";
    let email=inputmail.value;
    let password=inputpassword.value;
    let user={email,password};

    try{
        const response=await fetch("http://localhost:3000/auth/login",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify(user),

        });
        const data= await response.json();
        if(data.success){
            result.textContent="success";
            result.style.color="green";
            sessionStorage.setItem("currentUser",JSON.stringify(data.user));
            window.location.href="/E-walletapp_front/src/View/dashboard.html"; 
        }
        else{
            result.textContent="Email ou Password incorrect!";
            result.style.color="red";
        }
    }
    catch(error){
        console.log(error);
    }

}

function changerDisplay(){
    if(inputpassword.type==="password"){
        inputpassword.type="text";

    }
    else{
        inputpassword.type="password";
    }
}

