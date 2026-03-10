// 1 задание Создайте сет и добавьте в него элементы 'e' 'r' 'i' 'k' 't' 'h' 'e' 'b' 'e' 's' 't' через add и вывод в консоль
let b = new Set() // Сет объект который не принимает повторяющиеся значения 
b.add("e") // Метод добавления в Сет значений 
b.add("r")
b.add("i")
b.add("k")
b.add("t")
b.add("h")
b.add("e")
b.add("b")
b.add("s")
b.add("t")
console.log(b)
// 2 задание Создать кнопку и поле для ввода и написать функцию которая будет добавлять в этот набор, которые пользователи будут вводить в поля ввода, инпут
let a = document.querySelector(".in")
let d = document.querySelector(".but")
d.onclick = function () {
    let r = a.value
    b.add(r)
    console.log(b.has("e")) // Проверка есть ли объект в Сет 
}
//3 задание Создать кнопку и функцию, которая будет делать проверку, если введенный пользователем элемент есть, то выводим под кнопку запись true, если нет - false
let t = document.querySelector(".in2")

let y = document.querySelector(".but2")

let u = document.querySelector(".ner") 

y.onclick = function ( ){
   let j = t.value 
 if(b.has(j)) {
    u.innerHTML = "true"

 } else{
    u.innerHTML = "false"

 }
} 
 //4 Задание  Создать функцию, при нажатии на кнопку она
// перебирает массив с помощью for of и возвращает
// нам новый массив, куда входят все элементы больше
// 5 (массив произвольный)
let c  = new Set([1,2,3,4,5,6,7,8,9,10])
let l = document.querySelector(".but3")
l.onclick = function() {
        
        for(let g of c ){
        if (g > 5){
            console.log(g)
        }
    }
}