const variableName ="Welcome to variable";

const singleQuotes='Hello!'
const doubleQuotes="Hello!!"
console.log(singleQuotes);
console.log(doubleQuotes);



const name='Jane';
const backtick=`hello, ${name}, welcome!`


console.log(backtick);



const backticks= `${2 + 2}`;
console.log(backticks);


string
const singleQuotes= "Hello";
const doubleQuotes= "Hello!!";
const backticks= `${2+2}`;

Number
const firstNumber= 5;
const secondNumber= 10;

const result= firstNumber /secondNumber

console.log(result);



const age=20;

console.log(age > 18);

Null

let age1= null;
console.log( age1);


object

const name='John';
const age=25;


const person={
    name:'John',
    age:25,
}

console.log(typeof person.age)



Array
const arr=[1,2,3,4]
console.log(arr)

const date=new Date();
console.log(typeof date);



statistically typed

let message= 'Hello , World!';
console.log(typeof message);

message= 5
console.log(typeof message);


Comparison operator

const a= 5
const b=10


console.log(a >= b);




console.log(true == 1);
console.log("5" == 5);




const age= 19;
if(age > 18){
    console.log("You may enter");

}else if(age===18){
    console.log("You just turned 18, welcome");
}else{
    console.log("Grow up")
}



while loop

let i =1;

while (i<11){
    console.log(i);
    i++;
}



//The For Loop


for(let  i =0 ; i<10;  i++){
    console.log(i);
}




function a(number){
    
    return number*number;
}
const result=a(5)
console.log(result);


// Example of function 


// const name = function(params){

// }


// const name = (params)=>{

// }



function sayHi(name){
    console.log(`Hi, ${name}!` )

}

sayHi("Joe")





for (let i = 1; i <= 10; i++) {
  console.log("2 x " + i + " = " + (2 * i));
}




for (let i=1; i<=10 ; i++){
    console.log("2 *" +  i + " = " + (2*i));
}



function add(a,b){
    return a+b;

}

const sum=add(2,2);
console.log(sum);