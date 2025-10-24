"use strict"


const body = document.body;

// function uden parameter er hvis der ikke står noget i parenteser. Det nedenfor er en function uden parameter

function updateBackground() {
const width = window.innerWidth;        // innerWidth på browser vinduet (browsers indvendige bredde) gemmes i variablen width 

// Betingelser (if, else if, else)

    if (width < 480){
        body.style.background = "skyblue";
    }
    else if (width < 760){
        body.style.background = "orange";
    }
    else if (width < 960){
        body.style.background = "purple"; 
    }
    else if (width < 1024){
        body.style.background = "pink"; 
    }
     else if (width < 1200){
        body.style.background = "emerald"; 
    }
    else {
        body.style.background = "yellowgreen"; 
    }
}


// Opgave 03: lav andre betingelser på 480 (ny farve); 760 (ny farve); 960 (ny farve); 1024 (ny farve); 1200 slut den her. 
// Slet de andre værdier og indsæt de nye foroven.



// Kør function ved load
updateBackground();

// Kør function igen når vinduet ændres
window.addEventListener("resize", updateBackground);
