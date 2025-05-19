var operations = []
var numbers = []
var num = ""
var My_result = 0
var pervious = []
/* Operations Numbers
   1. +
   2. -
   3. *
   4. /
*/ 



function getNum(value){
    num += value
    pervious.push(value)
    document.getElementById("result").innerHTML = pervious.join("")
    
}
function Multi(){
    pervious.push("*")
    document.getElementById("result").innerHTML = pervious.join("")
    numbers.push(parseFloat(num))
    operations.push(3)
    num = ""
}
function Div(){
    pervious.push("/")
    document.getElementById("result").innerHTML = pervious.join("")
    numbers.push(parseFloat(num))
    operations.push(4)
    num = ""
}
function add(){
    pervious.push("+")
    document.getElementById("result").innerHTML = pervious.join("")
    numbers.push(parseFloat(num))
    operations.push(1)
    num = ""
}
function subtract(){
    pervious.push("-")
    document.getElementById("result").innerHTML = pervious.join("")
    numbers.push(parseFloat(num))
    operations.push(2)
    num = ""
}
function equals(){
    numbers.push(parseFloat(num))
    num = ""
    My_result = numbers[0]
    for (var i = 0 ; i<operations.length;i++){
        if (operations[i] == 1){
            My_result += numbers[i+1]
        }
        else if(operations[i] == 2){
            My_result -= numbers[i+1]
        }
        else if(operations[i] == 3){
            My_result *= numbers[i+1]
        }
        else{
            My_result /= numbers[i+1]
        }

    }
    document.getElementById("result").innerHTML = My_result
    while (numbers.length){numbers.pop();}
    while (operations.length){operations.pop();}
    while (pervious.length){pervious.pop()}
    pervious.push(My_result)
    num = My_result
   
    
}

function Clear(){
    while (numbers.length){numbers.pop();}
    while (operations.length){operations.pop();}
    while (pervious.length){pervious.pop()}
    num = ""
    document.getElementById("result").innerHTML = ""
}

function dot(){
    num += "."
    pervious.push(".")
    document.getElementById("result").innerHTML = pervious.join("")
    
}

function Del(){
    num = ""
    pervious.pop()
    document.getElementById("result").innerHTML = pervious.join("")
    while (numbers.length){numbers.pop();}
    while (operations.length){operations.pop();}
    for(p of pervious){
        if (p == "+"){
            numbers.push(parseFloat(num))
            operations.push(1)
            console.log(numbers)   
            console.log(operations)
            num = ""
        }
        else if(p == "-"){
            numbers.push(parseFloat(num))
            operations.push(2)
            console.log(numbers)   
            console.log(operations)
            num = ""
        }
        else if(p == "*"){
            numbers.push(parseFloat(num))
            operations.push(3)
            console.log(numbers)   
            console.log(operations)
            num = ""
        }
        else if(p == "/"){
            numbers.push(parseFloat(num))
            operations.push(4)
            console.log(numbers)   
            console.log(operations)
            num = ""
        }
        else{
            num += p
        }
    }
}