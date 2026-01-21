const qrdiv=document.querySelector(".qrdiv");
const qrimg=document.querySelector("#qrimage");
const inputbox=document.querySelector(".input-box");
const btn=document.querySelector("#btn");



function generateqr(){
    if(inputbox.value.length>0){
    qrimg.src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Example "+inputbox.value;
    qrdiv.style.display = "block";
    }
    else{
        alert("please enter url!");
    }
}
btn.addEventListener("click",generateqr);