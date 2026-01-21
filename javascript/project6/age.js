const  inputbox=document.querySelector("#input-box");
const calcbtn=document.querySelector(".box button");

function calculate(){
    let dob =inputbox.value;

    if(!dob){
        alert("please enter valid dob!");
        return;
    }
    const dobvalue=new Date(dob);
    const today =new Date();

    let years=today.getFullYear()-dobvalue.getFullYear();
    let months=today.getMonth()-dobvalue.getMonth();
    let days=today.getDate()-dobvalue.getDate();
    
    if(days<0){
        months--;
        const prevmonth=new Date(today.getFullYear(),today.getMonth(),0);
        days+=prevmonth.getDate();
    }
    if(months<0){
        years--;
        months+=12;
    }
    const result=`year is: ${years}, months is : ${months}, days is:${days}`;

    let resultdiv=document.querySelector(".result-div");

    if(!resultdiv){
    resultdiv=document.createElement('div');
    resultdiv.className="result-div";
    resultdiv.style.marginTop='20px';
    resultdiv.style.fontSize='18px';
    document.querySelector(".container").appendChild(resultdiv);
    }
     resultdiv.textContent=result;
}
 calcbtn.addEventListener('click',calculate);