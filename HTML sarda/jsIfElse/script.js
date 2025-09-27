// const myText=document.getElementById("myText");
// const mySubmit=document.getElementById("mySubmit");
// const resultElement=document.getElementById("resultElement");

// let age;
// mySubmit.onclick=function(){

//     age=myText.value;
//     age=Number(age);

//     if(age >=100) {
//         resultElement.textContent=`you are too old`;
//     }
//     else if(age==0){
//         resultElement.textContent=`You are just born`;
//     }
//     else if(age>=18 && age<45){
//         resultElement.textContent=`Hukka Huya`;
//     }
//     else if(age>=45){
//         resultElement.textContent=`You are Mature`;
//     }
//     else if(age<0){
//         resultElement.textContent=`Your age can't be below 0`;
//     }
//     else{
//         resultElement.textContent=`You are Gay`;
//     }
// }

const myText=document.getElementById("myText");
const mySubmit=document.getElementById("mySubmit");
const resultElement=document.getElementById("resultElement");

let age;

mySubmit.onclick=function(){
    age=myText.value;
    age=Number(age);

    if(age >=100) {
        resultElement.textContent=`you are too old`;
    }
    else if(age==0){
        resultElement.textContent=`You are just born`;
    }
    else if(age>=18 && age<45){
        resultElement.textContent=`Hukka Huya`;
    }
    else if(age>=45){
        resultElement.textContent=`You are Mature`;
    }
    else if(age<0){
        resultElement.textContent=`Your age can't be below 0`;
    }
    else{
        resultElement.textContent=`You are Gay`;
    }
}