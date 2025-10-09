
// 1. Crea una función que reciba dos números y devuelva su suma
function funcion1(a, b) {
    let suma = a + b
    console.log(suma)
}
funcion1(5, 6)

// 2. Crea una función que reciba un array de números y devuelva el mayor de ellos
function fun2(numberArray = []) {
    let bigger = 0
    numberArray.forEach(function (value) {
        if (value > bigger) {
            bigger = value
        }
    })
    console.log(bigger + " es el mayor")
}
fun2([1, 2, 3, 4, 5, 3, 6, 8, 2, 2, 2, 2, 2])

/*----------RECOMENDACION CHATGPT-----------
function fun2(numberArray = []) {
    const bigger = Math.max(...numberArray);
    return bigger;
}
console.log(fun2([1,2,3,4,5,3,6,8,2]));
*/
// 3. Crea una función que reciba un string y devuelva el número de vocales que contiene
function fun3(palabra = "") {
    let palabrarr = palabra.toLowerCase().split("")
    let counter = 0
    for (let value of palabrarr) {
        if ("aeiouáéíóú".includes(value)) { // comprobamos si es una vocal
            counter++;
        }
    }
    return `Encontradas ${counter} vocales en : ${palabra}`
}
console.log(fun3("ole ole ole y esas cosas con muchas vocales"))


// 4. Crea una función que reciba un array de strings y devuelva un nuevo array con las strings en mayúsculas
function fun4(arryStng = [""]) {
    let arryStngUp = []
    arryStng.forEach((value) => arryStngUp.push(value.toUpperCase()))
    return arryStngUp
}
let muestra = fun4(["casa", "perro", "baqueta"])
muestra.forEach((value) => console.log(value))
/*  ----------RECOMENDACION CHATGPT-----------
    function fun4(arr = [""]) {
    return arr.map(value => value.toUpperCase());
}
*/

// 5. Crea una función que reciba un número y devuelva true si es primo, y false en caso contrario
function fun5(n) {
    if (n < 2) return false; // 0 y 1 no son primos
    for (let i = 2; i < n; i++) {
        if (n % i == 0) {
            return false; // encontramos un divisor
        }
    }
    return true; // no se encontró ningún divisor
}
// Ejemplos
console.log(fun5(5))
// 6. Crea una función que reciba dos arrays y devuelva un nuevo array que contenga los elementos comunes entre ambos
/*function fun6(ar1 = [], ar2 = []){
    let arComun = []
    ar1.forEach((value)=> ar2.includes(value)? arComun.push(value): console.log("mala suerte"))
    return arComun
}*/
function fun6(ar1 = [], ar2 = []) {
    return ar1.filter(value => ar2.includes(value));
}
fun6(["j", "c", "f"], ["a", "f", "g"]).forEach((value) => console.log(value))

// 7. Crea una función que reciba un array de números y devuelva la suma de todos los números pares
function fun7(ar1 = [0]) {
    let total = 0
    ar1.forEach(value => value % 2 == 0 && (total += value))
    console.log(`La suma total de los números pares es: ${total}`)
    return total
}
fun7(["a", 7, 8, 3, 22, 44, 1])

// 8. Crea una función que reciba una cadena de texto y devuelva la misma cadena con las palabras en orden inverso
function fun8(cadena = "") {
    let cadenArr = cadena.split("")
    //-- let letrArrs = [...cadena] --
    let reverseCadenArr = []
    for (i = cadenArr.length; i >= 0; i--) {
        reverseCadenArr.push(cadenArr[i])
    }
    return console.log(reverseCadenArr.join(""))
}
fun8("aeiou")
fun8("casa")
/*  ----------RECOMENDACION CHATGPT-----------
    function fun8(cadena = "") {
    return cadena.split(" ").reverse().join(" ");
    }
    console.log(fun8("hola mundo")); // "mundo hola"
*/

// 9. Crea una función que calcule el factorial de un número dado
function fun9(a = 0) {
    let fact = 1
    for ( let i = a; i >= 1; i--) {
        fact *= i
    }
    return fact
}
console.log(fun9(9))