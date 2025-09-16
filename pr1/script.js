const inp1 = document.getElementById('inp1')
const inp2 = document.getElementById('inp2')
const inp3 = document.getElementById('inp3')
const btn = document.getElementById('btn')
const result = document.getElementById('result')

btn.addEventListener('click', rez)


function rez() {
    let a = inp1.value
    let b = inp2.value
    let c = inp3.value

    a = Number(a)
    b = Number(b)
    c = Number(c)

    if (a == ('') || b == ('') || c == ('')){
        result.textContent = ('Ведите все данные.')
    } else if (isNaN(a) || isNaN(b) || isNaN(c)) {
        result.textContent = ('Вы ввели не число.')
    } else if (a<0 || b<0 || c<0){
        result.textContent = ('Вы ввели отрицательное значение.')
    } else if ((a+b<=c) || (a+c<=b) || (b+c<=a)){
        result.textContent = ('Такого треугольника не существует.')
    } else if ((a===b) && (a===c)) {
        result.textContent = ('Ваш треугольник - равносторонний')
    } else if(a==b || a==c || b==c){
        result.textContent = ('Ваш треугольник - равнобедренный')
    } else{
        result.textContent = ('Ваш треугольник - разносторонний')
    }
}

console.log('njfb');
