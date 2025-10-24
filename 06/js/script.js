"use strict";


const getZoomBtn = document.getElementById("zoomBtn");
const getWordElem = document.getElementById("word");




getZoomBtn.addEventListener("click", function() {

    if (this.textContent == "Zoom ind"){
        getWordElem.style.fontSize = "20rem";
        getWordElem.style.fontFamily = "Times New Roman, Times, serif";
        getWordElem.style.color = "purple";
        this.textContent = "Zoom ud";
    }
    else {
        getWordElem.style.fontSize = ""; // ændrer tilbage til standard størrelse
        getWordElem.style.fontFamily = ""; // ændrer tilbage til standard font
        getWordElem.style.color = ""  // ændrer tilbage til standard farve
        this.textContent = "Zoom ind";  
     }
});


   