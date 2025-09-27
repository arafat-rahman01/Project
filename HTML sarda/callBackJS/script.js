const age=[16,42,34,43,5,6,7];
const adults=age.filter(isAdult);

console.log(adults);

function isAdult(element){
    return element>=18
}