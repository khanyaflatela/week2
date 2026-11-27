
function sum(num) {
    if (typeof num !== "number" || num % 1 !== 0) {
        return "The value passed is not a number";
    }

    let total = 0;

    for (let i = 0; i <= num; i++) {
        total += i;
    }

    return total;
}

console.log(sum(5));


function factorial(num) {
    let result = 1;

    for (let i = 1; i <= num; i++) {
        result = result * i;
    }

    console.log(result);
}

factorial(4);


function funnyMath(a, b, c, d) {

    if (arguments.length == 2) {
        return a - b;
    }

    else if (arguments.length == 3) {
        return a + b + c;
    }

    else if (arguments.length == 4) {
        return (a + b) / (c + d);
    }
}

console.log(funnyMath(8, 2));
console.log(funnyMath(8, 2, 3));
console.log(funnyMath(8, 2, 3, 5));


let numbers = [1, 2, 3, 45, 6, 44];

let newArray = [];

for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] % 2 == 0) {
        newArray.push(numbers[i]);
    }
}

newArray.sort(function(a, b) {
    return a - b;
});

console.log(newArray);
[2, 6, 44]

let me = {
    firstName: "Khanya",
    lastName: "Flatela",
    age: 23,
    favouriteColour: "Blue",
    dreamCar: "BMW"
};

console.log(me);


me.favouriteFood = "Pizza";

console.log(me);

delete me.age;

console.log(me);