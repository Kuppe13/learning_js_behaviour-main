"use strict";


// const getWordElem = document.getElementById("word");

// getWordElem.addEventListener("click", function() {
//     this.innerHTML = "<strong>BILKA!</strong>"
// });


// const getWordElem = document.getElementById("word");

// getWordElem.addEventListener("click", function() {

//     if (this.textContent == "Hvem ka"){
//         this.innerHTML = "<strong>BILKA!</strong>";
//     }
//     else {
//         this.innerHTML = "Hvem ka";
//      }
// });


const getWordElem = document.getElementById("word");

getWordElem.addEventListener("click", function() {

    if (this.textContent == "Det ta'r kun 5 minutter"){                 // tager fat i et elemet og ændrer teksten
        this.innerHTML = "<strong>og så er du i Netto.</strong>";       // tager fat i et element og man kan tilføje HTML i det fx 
    }
    else {
        this.innerHTML = "Det ta'r kun 5 minutter";
     }
});

const getNikeElem = document.getElementById("nike");

getNikeElem.addEventListener("click", function() {

    if (this.textContent == "Just do it!"){
        this.innerHTML = "<strong>Nike</strong>";
    }
    else {
        this.innerHTML = "Just do it!";
     }
});

const getJyskElem = document.getElementById("jysk");

getJyskElem.addEventListener("click", function() {

    if (this.textContent == "Et godt tilbud for alle, dag og nat."){
        this.innerHTML = "<strong>JYSK</strong>";
    }
    else {
        this.innerHTML = "Et godt tilbud for alle, dag og nat.";
     }

});