/*
Clase 22 - Ejercicios: Strings
Vídeo: https://youtu.be/1glVfFxj8a4?t=7226
*/

// 1. Concatena dos cadenas de texto
let stringPueba = "Este es un string de prueba"

// 2. Muestra la longitud de una cadena de texto
console.log(stringPueba.length)
console.log(stringPueba.toLowerCase())
console.log(stringPueba[0] + " y " + stringPueba[stringPueba.length - 1])
// 3. Muestra el primer y último carácter de un string

// 4. Convierte a mayúsculas y minúsculas un string

// 5. Crea una cadena de texto en varias líneas
let stringlarguillo = `Esto es un string la ostia de largo que ademas 
                        añadire el anterior string: 
                        ${stringPueba}`
console.log(stringlarguillo)
// 6. Interpola el valor de una variable en un string

// 7. Reemplaza todos los espacios en blanco de un string por guiones

// 8. Comprueba si una cadena de texto contiene una palabra concreta
console.log( stringlarguillo.replace("ostia","caramba").trim())

// 9. Comprueba si dos strings son iguales

// 10. Comprueba si dos strings tienen la misma longitud