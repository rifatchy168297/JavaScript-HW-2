const incrementBtn = document.querySelector('.counter .increment');
const counterInput = document.querySelector('.counter input');
const decrementBtn = document.querySelector('.counter .decrement');
function incrementNumber(){
    counterInput.value = Number(counterInput.value) + 1;
}
function decrementNumber(){
    if(counterInput.value > 1){
        counterInput.value = Number(counterInput.value) - 1;

    }
}

function resetNumber(){
    if(counterInput.value < 1){
        counterInput.value = 1;
    }
}

incrementBtn.addEventListener('click', incrementNumber);
decrementBtn.addEventListener('click', decrementNumber);
counterInput.addEventListener('keyup', resetNumber);


// PASSWORD

const eyeBtn = document.querySelector('.inputForm button');
const passwordInput = document.querySelector('.inputForm input');
const error = document.querySelector('.passwordForm .error')
 

function unhidden(){
    if (passwordInput.type == 'password') {
        passwordInput.type = 'text';
        eyeBtn.innerHTML = '<i class="bi bi-eye"></i>';
    } else {
        passwordInput.type = 'password';
        eyeBtn.innerHTML = '<i class="bi bi-eye-slash"></i>';
    }
}

function passwordCheck(){
    if(passwordInput.value.length < 8){
        error.innerText = 'Enter a Strong Password'
    } else {
        error.innerText = null;
    }
}

eyeBtn.addEventListener('click', unhidden)
passwordInput.addEventListener('keyup', passwordCheck)

// const btn = document.querySelector('.changBG');
        
// Array of colors to choose from
// const colors = [
//     '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', 
//     '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2',
//     '#F8B195', '#C06C84', '#6C5B7B', '#355C7D',
//     '#fab5'
// ];

// function getRandomColor() {
//     const letters = '0123456789ABCDEF';
//     let color = '#';
//     for (let i = 0; i < 6; i++) {
//         color += letters[Math.floor(Math.random() * 16)];
//     }
//     return color;
// }

// btn.addEventListener('click', function() {
//     const randomColor = colors[Math.floor(Math.random() * colors.length)];
//     document.body.style.backgroundColor = randomColor;

// });

function getRandomColor(){
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    const color = `rgb(${r}, ${g}, ${b})`;
    return color;
}

const colorBtn = document.querySelector('.changeBG');

function colorChange(){
    document.body.style.backgroundColor = getRandomColor();
}

colorBtn.addEventListener('click', colorChange);

