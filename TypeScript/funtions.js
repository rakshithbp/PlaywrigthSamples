function add(a, b) {
    return a + b;
}
console.log(add(10, 15));
var myMul = function (x, y, z) {
    if (z != undefined) {
        return x * y * z;
    }
    else {
        return x * y;
    }
};
console.log(myMul(10, 5));
console.log(myMul(1, 2, 3));
function Greet(name, greeting) {
    if (greeting === void 0) { greeting = 'Hello'; }
    return greeting + " : " + name + "!";
}
console.log(Greet('Steve'));
console.log(Greet('Stee', 'Hi'));
var myAdd = function (x, y) {
    return x + y;
};
console.log(myAdd(10, 15));
var getResult1 = function (username, points) {
    return "User - ".concat(username, " , Scored - ").concat(points, ".");
};
console.log(getResult1('Peter', 20));
function concatenateString() {
    var strings = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        strings[_i] = arguments[_i];
    }
    return strings.join(' ');
}
console.log(concatenateString("Hello", "World"));
function processNumbers(numbers, callback) {
    for (var _i = 0, numbers_1 = numbers; _i < numbers_1.length; _i++) {
        var num = numbers_1[_i];
        callback(num);
    }
}
function printNumber(num) {
    console.log(num);
}
var numbersArray = [1, 2, 3, 4, 5];
processNumbers(numbersArray, printNumber);
