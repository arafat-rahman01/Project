function generatePassword(length,inclueLowerCase,includeUpperCase,incluseNumbers,inclueSymboles){
    const lowercaseChars="abcdefghijklamnopqrstuvwxyz";
    const uppercseChars="ABCDEFGHIJKLAMNOPQRSTUVWXYZ";
    const numberChars="0123456789";
    const symboleChars="!@#$%^&*()_+=";

    let allowedChars="";
    let password="";

    allowedChars+=inclueLowerCase?lowercaseChars:"";
    allowedChars+=includeUpperCase?uppercseChars:"";
    allowedChars+=incluseNumbers?numberChars:"";
    allowedChars+=inclueSymboles?symboleChars:"";

    if(length<=0){
        return `(passwoed lenght must be at least one)`;
    }
    if(allowedChars.length===0){
        return `(At least 1 set of char needs to be selected)`;
    }

    for(let i=0;i<length;i++){
        const randomIndex=Math.floor(Math.random()*allowedChars.length);
        password+=allowedChars[randomIndex];
    }

    return password;
}

const passLength=12;
const inclueLowerCase=true;
const includeUpperCase=true;
const incluseNumbers=true;
const inclueSymboles=true;


const password= generatePassword(passLength,
                                inclueLowerCase,
                                includeUpperCase,
                                incluseNumbers,
                                inclueSymboles);

console.log(`Generate Password: ${password}`);