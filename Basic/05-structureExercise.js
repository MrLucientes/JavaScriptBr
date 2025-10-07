/*
Clase 28 - Ejercicios: Estructuras
Vídeo: https://youtu.be/1glVfFxj8a4?t=11451
*/

// 1. Crea un array que almacene cinco animales

let granja = ["perro","gato","caballo","vaca","buey"]

// 2. Añade dos más. Uno al principio y otro al final

granja.push("conejo")
granja.unshift("unicornio")

// 3. Elimina el que se encuentra en tercera posición

let eliminado = granja.splice(2,1);
console.log(`Has eliminado: ${eliminado}`);
console.log(granja)
// 4. Crea un set que almacene cinco libros
let libreia = new Set(["libro1","libro2","libro3","libro4","libro5"])

// 5. Añade dos más. Uno de ellos repetido

libreia.add("libro6")
libreia.add("libro6")

// 6. Elimina uno concreto a tu elección
libreia.delete("libro4")
console.log([...libreia]);

// 7. Crea un mapa que asocie el número del mes a su nombre

let calendario = new Map([[1,"Enero"],[2,"Febrero"],[3,"Marzo"],[4,"Abril"],[5,"Mayo"]])

// 8. Comprueba si el mes número 5 existe en el map e imprime su valor

calendario.has(5)?console.log(calendario.get(5)) : console.log("nasty de plasty") 

// 9. Añade al mapa una clave con un array que almacene los meses de verano
let veraniegoarray = ["junio","julio","agosto"]
calendario.set("verano",veraniegoarray)
console.log(calendario)

// 10. Crea un Array, transfórmalo a un Set y almacénalo en un Map
let granjasetada = new Set(granja)
let granjamapeada = new Map ()
let i = 0

granjasetada.forEach(valor => {granjamapeada.set(i,valor), i++})
console.log(granjamapeada)
