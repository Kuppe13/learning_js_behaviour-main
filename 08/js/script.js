"use strict";


// const getWordElem = document.getElementById("word");

// getWordElem.addEventListener("click", function() {
//     this.classList.add("bounce");
//     setTimeout(()=>this.classList.remove("bounce"),600);     // setTimeout: forsinker det der skal vises (delay)
// });


// const getWordElem = document.getElementById("word");

// getWordElem.addEventListener("click", function() {
//     this.classList.add("shake");
//     setTimeout(()=>this.classList.remove("shake"),400);
// });


const getWordElem = document.getElementById("word");

getWordElem.addEventListener("click", function() {
    this.classList.add("spin");
    setTimeout(()=>this.classList.remove("spin"),600);
});

// const getWordElem = document.getElementById("word"); 

// getWordElem.addEventListener("click", function() {
//     this.classList.add("fade");                                 // this refererer til getWordElem
//     setTimeout(()=>this.classList.remove("fade"),1000);
// });


