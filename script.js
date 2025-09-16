// console.log('kaka');

// let per1 = 'pipi'
// per1 = 'pypy'

// const per3 = 123
// console.log(per1);

// function popa(a,b,c,d) {
//     console.log('pipipupu');
//     console.log(a+b+c+d);
//     return 2354
//     console.log('bb');
// }

// console.log(popa(10,20,40,'sdjkfngsn'));


// let x = 10
// let y = 6

// function summ(a,b) {
//     console.log(a+b);
// }
// summ(x,y)

// function razn(a,b) {
//     return a-b
// }
// console.log(razn(x,y));



function hi() {
    alert('kaka')
}

const btN = document.getElementById('qq')

btN.addEventListener('click', hi)

function say1() {
    alert('поставьте 5 пж')
}

function say2() {
    alert('ну пожалуйста')
}

function say3() {
    alert('ну блииин')
}

const btn1 = document.getElementById('kv1')
const btn2 = document.getElementById('kv2')
const btn3 = document.getElementById('kv3')

btn1.addEventListener('click', say1)
btn2.addEventListener('click', say2)
btn3.addEventListener('click', say3)

// const inp = document.getElementById('inp')
// const btn = document.getElementById('btn')
// btn.addEventListener('click', getValue)
// const result = document.getElementById('result')

// function getValue() {
//     result.textContent += inp.value + " "
//     inp.value=""
// }

// Number()
// function znach() {
//     console.log(inp.value)
//     inp.value=""
// }


const inp = document.getElementById('inp')
const inp2 = document.getElementById('inp2')
const btn = document.getElementById('btn')

btn.addEventListener('click', summ)
const result = document.getElementById('result')

function summ() {
    let a = inp.value
    let b = inp2.value

    if (isNaN(a)||isNaN(b)) {
        result.textContent = ('Вы ввели не число')
    } else {
        result.textContent = Number(a)+Number(b)
    }
}


let x = true
let y = false

if (x == x) {
    console.log('Истина');

} else{
    console.log('Ложь');
    
}