"use strict"


const nightColorBtn = document.getElementById("nightColorBtn");  // CamelCase er blevet brugt her
const lightColorBtn = document.getElementById("lightColorBtn");
const happyColorBtn = document.getElementById("happyColorBtn");
const body = document.body;


nightColorBtn.addEventListener("click", () => {     // add event listener er også en function, lige som () => 
    body.style = "background: #37176dff";           // så der er en function inde i en function
})

lightColorBtn.addEventListener("click", () => {
   body.style = "background: #9fb773ff"; 
})

happyColorBtn.addEventListener("click", () => {
    body.style = "background: #ffdd67ff"; 
 })


// function
function greetings() {
    console.log("Wazzzzzzzzup!");
}

greetings();