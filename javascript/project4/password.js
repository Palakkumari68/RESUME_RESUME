const passwordBox= document.querySelector(".display input")
const copy= document.querySelector(".display img")
const generatebutton= document.querySelector(".last button")

generatebutton.addEventListener("click",generatepassword);
copy.addEventListener("click",copyfun);


const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const lowerCase = "abcdefghijklmnopqrstuvwxyz";

const numbers = "0123456789";

const symbols = "@#$%^&*()_+~|}{[]></-=";

const allchar=upperCase+lowerCase+numbers+symbols;
const length=12;

function generatepassword(){
    let password="";
    password+=upperCase[Math.floor(Math.random()*upperCase.length)];
    password+=lowerCase[Math.floor(Math.random()*lowerCase.length)];
    password+=numbers[Math.floor(Math.random()*numbers.length)];
    password+=symbols[Math.floor(Math.random()*symbols.length)];

    while(password.length<length){
      password+=allchar[Math.floor(Math.random()*allchar.length)];
    }
    passwordBox.value=password;
}

function copyfun(){
  passwordBox.select();
  document.execCommand("copy"); 
  alert("copied password");
}