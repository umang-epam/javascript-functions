console.log(greet("Umang"));
function greet(name) {
    return `Hello, ${name}!`;
}


console.log("Function using var");

try{
    console.log(greet2("US"));
}catch(e){
    console.log(e);
}

var greet2 = function(name) {
    return `Hello, ${name}!`;
}
console.log("After function declaration");
console.log(greet2("Umang"));