// const myCheckbox=document.getElementById("myCheckbox");
// const visaBtn=document.getElementById("visaBtn");
// const mastercardBtn=document.getElementById("mastercardBtn");
// const paypalBtn=document.getElementById("paypalBtn");
// const mySubmit=document.getElementById("mySubmit");
// const subResult=document.getElementById("subResult");
// const paymentResult=document.getElementById("paymentResult");

// mySubmit.onclick = function(){

//     if(myCheckbox.checked){
//         subResult.textContent=`You are Subscribe!`;
//     }
//     else{
//         subResult.textContent=`You are NOT Subscribe!`;
//     }

//     if (visaBtn.checked) {
//         paymentResult.textContent = `You selected Visa.`;
//     } else if (mastercardBtn.checked) {
//         paymentResult.textContent = `You selected Mastercard.`;
//     } else if (paypalBtn.checked) {
//         paymentResult.textContent = `You selected PayPal.`;
//     } else {
//         paymentResult.textContent = `No payment method selected.`;
//     }
    
// }

const myCheckbox=document.getElementById("myCheckbox");
const cseBtn=document.getElementById("cseBtn");
const ictBtn=document.getElementById("ictBtn");
const bbaBtn=document.getElementById("bbaBtn");
const mySubmit=document.getElementById("mySubmit");
const subResult=document.getElementById("subResult");
const paymentResult=document.getElementById("paymentResult");

mySubmit.onclick=function(){
    if(myCheckbox.checked){
        subResult.textContent=`You r subs`;
    }
    else {
        subResult.textContent=`You r not saubs`;
    }
    
    if (cseBtn.checked) {
        paymentResult.textContent = `You selected Visa.`;
    } else if (ictBtn.checked) {
        paymentResult.textContent = `You selected Mastercard.`;
    } else if (bbaBtn.checked) {
        paymentResult.textContent = `You selected PayPal.`;
    } else {
        paymentResult.textContent = `No payment method selected.`;
    }
}