let baseNumber = 6;

function calculateGrade(score){
    score = (baseNumber* 10)+5;

    if( score >= 90 && score <=100){
        return 'A';
    } else if(score >=80 && score <89){
        return 'B';
    }else if(score >=70 && score <= 79){
        return 'C';
    }else if(score >=60 && score <=69){
        return 'D';
    }else{
        return 'F';
    }
}

function showStars(rows){
    rows = baseNumber + 2;
    
    for(let i=1; i<=rows; i++){
        let pattern = '';
        for(let j=0; j<i; j++){
            pattern += '*';
        }
    console.log(pattern);
    }
}

function isPrime(n){
    n = baseNumber + 10;
    
    for (let factor = 2; factor < n; factor++)
        if (n % factor === 0) 
            return false; 
  
    return true; 
}

function multiplicationTable(n){
    n = baseNumber;

    for(let count = 1; count <= 10; count++){
        console.log(n + " * " + count + " = " + (n*count));
    }    
}

console.log("Base Number = "+baseNumber);
console.log(" ");

console.log("Grade Calculator");
console.log("Grade = "+calculateGrade()); //Expected output: D
console.log(" ");

console.log("Star Pattern");
showStars(); 
//Expected output: right triangle with base and height of 8 stars
console.log(" ");

console.log("Prime Number Checker");
console.log("isPrime = " +isPrime()); //Expected output: false
console.log(" ");

console.log("Multiplication Table");
multiplicationTable(); //Expected output: multiplication table of 6