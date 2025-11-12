function add(a:number,b:number): number{
    return a+b;
}
console.log(add(10,15));

let myMul=function(x:number,y:number,z?:number):number{
    if(z!= undefined){
        return x*y*z;
    }
    else{
        return x*y;
    }
}
console.log(myMul(10,5));
console.log(myMul(1,2,3));


function Greet(name:string , greeting:string = 'Hello'):string{
    return greeting+" : " + name +"!";
}
console.log(Greet('Steve'));
console.log(Greet('Stee','Hi'));

let myAdd = function(x:number,y:number):number{
    return x+y;
}
console.log(myAdd(10,15));


let getResult1=(username:string, points:number): string => {
    return `User - ${username} , Scored - ${points}.`;
}
console.log(getResult1('Peter',20));

function concatenateString(...strings:string[]):string{
    return strings.join(' ');
}
console.log(concatenateString("Hello","World"));

function processNumbers(numbers:number[],callback:(num:number)=>void):void{
    for (let num of numbers){
        callback(num);
    }
}

function printNumber(num:number){
    console.log(num);
}

let numbersArray = [1,2,3,4,5];
processNumbers(numbersArray,printNumber);