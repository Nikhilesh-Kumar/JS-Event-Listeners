//  event Listner

// addEventListner


// let btn = document.getElementById('btn');

/* test =()=>{
    console.log('test function was called')
} */

// btn.addEventListener('click',test);
/*  test was called on above line using just the test keyword , 
    it is a concept called passing reference of the function */

// instead we can write above eventlistner function along with another function invoked as below

/* btn.addEventListener('click', ()=>{
    console.log('test was written here directly and was called on button click')
}) */


// when you use addEventListner and perform a click it passes data in form of variable 
// called (event or e) and if you pass that variable (event or e) in function you can get 
// whole data of that event, lets see below how

/* btn.addEventListener('click', (event)=>{
    console.log(event);
    console.log(event.target);
    console.log(event.target.innerText + ' was clicked');
}) */


// and if the function is written separately then check below how to do


/* test = (event) => {
    console.log('test function was called');
    console.log(event);
    console.log(event.target);
    console.log(event.target.innerText + ' was clicked');
}

btn.addEventListener('click', test); */

// Now if we have multiple button and want to track which specific button was clicked


/* let btn = document.querySelector('#btn'); */           /* here only one element means only one button is targeted */
// let btn = document.querySelectorAll('button');
// console.log(btn);

// now to check which specific button was clicked we have to run a loop (check in above statement - console.log(btn); )


/* let btns = document.querySelectorAll('button');
btns.forEach((btn)=>{
    btn.addEventListener('click', (e)=>{
        let btn = e.target
        console.log(btn.innerText +' was clicked');
        btn.innerText = 'Clicked'
        btn.setAttribute('disabled', true)
    })
}) */





// on mouse in
// onmouse out
// onchange
// onkeyup
// onkeyDown
// scroll
// load


/* let alert = document.querySelector('.alert');
let demo = document.querySelector('.demo');
demo.addEventListener('mouseover', ()=>{
    alert.innerText = 'cursor is inside demo box'
})

demo.addEventListener('mouseout',()=>{
    alert.innerText = 'cursor is outside demo box'
}) */


// on change event

/* let inputs = document.querySelectorAll('input');
inputs.forEach((input)=>{
    input.addEventListener('change', ()=>{
        console.log(input.value)
    })
}) */


// on keyup and on keydown


/* let input = document.querySelector('input')
input.addEventListener('keyup',()=>{
    console.log(input.value);
}) */


// load 
// scroll




// load 


/* 
let loader = document.querySelector('#loader');
loader.classList.remove('hidden')
loader.classList.add('page-loader')
window.addEventListener('load', ()=>{
    loader.classList.remove('page-loader')
    loader.classList.add('hidden')
})
*/



// scroll


/* let btnHelp = document.querySelector('.help');
window.addEventListener('scroll', ()=>{
    if(window.scrollY > 500){
        btnHelp.classList.add('show')
    }
    else{
        btnHelp.classList.remove('show')
    }
}) */



/* window.addEventListener('scroll', ()=>{
    console.log(window.scrollY);
})

*/



// Assignment



let nav = document.querySelector('.nav')
let midnav = document.querySelector('.midnav')

window.addEventListener('scroll', ()=>{
    console.log(window.scrollY)
    if(window.scrollY > 500){
        midnav.classList.add('show')
        midnav.classList.add('sticky')
    }
    else{
        midnav.classList.remove('show', 'sticky')
    }
})




