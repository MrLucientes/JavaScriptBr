/*
Clase 30 - Ejercicios: Bucles
Vídeo: https://youtu.be/1glVfFxj8a4?t=12732
*/

// NOTA: Explora diferentes sintaxis de bucles para resolver los ejercicios

// 1. Crea un bucle que imprima los números del 1 al 20

for (let i = 1; i < 21; i++) {
    console.log(`Imprimiendo el ${i}`)
}

// 2. Crea un bucle que sume todos los números del 1 al 100 y muestre el resultado
let suma = 0
for (let i = 1; i < 101; i++) {

    suma += i
    console.log(suma)
}
// 3. Crea un bucle que imprima todos los números pares entre 1 y 50
for (let i = 1; i < 51; i++) {

    if (i % 2 == 0)
        console.log(`Numero par: ${i}`)
}

// 4. Dado un array de nombres, usa un bucle para imprimir cada nombre en la consola
let lista = ["Carlos", "Pepe", "Maria", "Charo"]

for (let nombre of lista) {
    console.log(nombre)
}

// 5. Escribe un bucle que cuente el número de vocales en una cadena de texto
let palabra = "cosa rara y sas cosas y aaa"
let vocales = new Set(["a", "e", "i", "o", "u"])
let contador = 0
for (let i = 0; i < palabra.length; i++) {
    if (vocales.has(palabra[i])) {
        contador++
    }
}
// console.log([...palabra].filter(l => vocales.has(l)).length);
console.log(contador)

// 6. Dado un array de números, usa un bucle para multiplicar todos los números y mostrar el producto
let numberList = [1, 3, 5, 7, 9]
let resultado = 1
for (let multiplicador of numberList) {
    resultado *= multiplicador
    console.log(resultado)
}

// 7. Escribe un bucle que imprima la tabla de multiplicar del 5
for (i = 0; i < 11; i++) {
    console.log(i * 5)
}

// 8. Usa un bucle para invertir una cadena de texto
let paInvertir = "abcdefg12345"
for (i = paInvertir.length - 1; i >= 0; i--) {
    console.log(paInvertir[i])
}
//console.log(paInvertir.split("").reverse().join(""));


// 9. Usa un bucle para generar los primeros 10 números de la secuencia de Fibonacci
let a = 0, b = 1;
console.log(a);
console.log(b);

for (let i = 2; i < 10; i++) {
    let siguiente = a + b;
    console.log(siguiente);
    a = b;
    b = siguiente;
}
