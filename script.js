'use strict'

//Selecting Buttons

let showmodal = document.querySelectorAll('.show-modal');
let modal = document.querySelector('.modal');
let overlay = document.querySelector('.overlay');
let close = document.querySelector('.close-modal');

console.log(showmodal);
// loop is for selecting multiple buttons at one time buttons with same class name 
for(let i=0;i<showmodal.length;i++) 
    showmodal[i].addEventListener('click',function(){
   modal.classList.remove('hidden');
   overlay.classList.remove('hidden');
    });


    // This one For Single Button Use 

    
// showmodal.addEventListener('click',function(){
//   modal.classList.remove('hidden');
//    overlay.classList.remove('hidden');
// })

  let closed = function(){
         modal.classList.add('hidden');
   overlay.classList.add('hidden');
    }
 close.addEventListener('click',closed)
 overlay.addEventListener('click',closed)

 //close using Esc Key. 

 document.addEventListener('keydown',function(e){
     
  if(e.key === 'Escape' && ! modal.classList.contains('hidden')){
    closed()
  }
 })