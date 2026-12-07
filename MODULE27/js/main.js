function showMessage(){
    //alert("This is a function");
}

showMessage();

function sum(number1, number2){
    return number1 + number2;
}

console.log(sum(25,5))

function toCelsius(f){
    return (5/9) * (f-32);
}

console.log("54 fahrenheit is equal "+toCelsius(54)+"celsius")

var result = toCelsius(54);

console.log("54 fahrenheit is equal "+result+"celsius")

function dsFunction(){
    var localVar = "Digital School";
    // alert(localVar)
}

dsFunction();

function toSeconds(minutes){
    return minutes * 60;
}

console.log(toSeconds(60))

function triangleArea(baseLength, height){
    return 0.5 * baseLength * heigth;
}

console.log(triangleArea(5,7))

var car = {
    name: "Audi",
    color: "Black",
    year: 2019,
    kilometers: 0,
    startEngine: function(){
        alert("Vroooom!");
    },
    get getKilometers(){
        return this.kilometers;
    },
    set setKilometers(km){
        this.kilometers = km;
    }
}

