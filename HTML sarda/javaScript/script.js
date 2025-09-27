// let un;
// document.getElementById("mySubmit").onclick=function(){
//     un=document.getElementById("myText").value;
//     console.log(un);
// }

// let headingName;

// document.getElementById("mySubmit").onclick=function(){
//     headingName=document.getElementById("myText").value;
//     document.getElementById("myH1").textContent=`Hello ${headingName}`;
// }

// let age=window.prompt("How old are you");
// age=Number(age);
// age+=1;
// console.log(age, typeof age);

// let pi=3.14159;
// let radius;
// let circumference;


// document.getElementById("mySubmit").onclick=function(){
//     radius=document.getElementById("myText").value;
//     radius=Number(radius);
//     circumference=2*pi*radius;
//     document.getElementById("myH3").textContent=circumference + "cm";

// }


// const decreaseBtn=document.getElementById("decreaseBtn");
// const reasteBtn=document.getElementById("reasteBtn");
// const increseBtn=document.getElementById("increseBtn");

// const countLabel=document.getElementById("countLabel");
// let count=0;

// increseBtn.onclick=function(){
//     count++;
//     countLabel.textContent=count;
// }
// decreaseBtn.onclick=function(){
//     count--;
//     countLabel.textContent=count;
// }
// reasteBtn.onclick=function(){
//     count=0;
//     countLabel.textContent=count;
// }

const maxNum=100;
const minNum=1;
const answer=Math.floor(Math.random()*(maxNum-minNum+1)+minNum);

console.log(answer);