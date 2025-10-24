"use strict";


const changeImgBtn = document.getElementById("changeImage");
const getImage = document.getElementById("imagePlaceholder");



changeImgBtn.addEventListener("click", function() { 

    if (this.textContent == "Luk banan"){       // (this.textContent) refererer til en ydere function (i dette tilfælde knappen) == 
        getImage.src= "img/banana_1.webp";   // skift billede
        this.textContent = "Åben banan";
    }
    else {
        getImage.src= "img/banana_2.jpeg";   // skift billede
        this.textContent = "Luk banan";
     }
});


// hvorfor skifte mellem function og arrow function?
   // function () er anonym (inder function)
   // function (FFF) er navngivet og dermed ikke navngivet
   // ()=>  arrow function 
