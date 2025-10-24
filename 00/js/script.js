"use strict";   // bruges for at følge de nyeste JavaScript-standarder

document.write("Mojne!");  // "write" bruges ikke nødvendigvis mere, derfor det er streget over

alert("Hvis du ser denne her er du sød 10hi <'3");  // Ting i parenteser er stings (tekststykke)

console.log("Det er min besked i console: Så ved vi det virker wehu");  // "console.log" bruges til at skrive beskeder i browserens konsol


// VARIABLER (to slags: const (kan ikke ændres) og let))

const pi = 3.14;  // konstant variabel, kan ikke ændres 
                  // = tildelingsoperator, bruges til at tildele en værdi til en variabel

// Konventioner (naming conventions): PascalCase, CamelCase, KebabCase og SnakeCase (måde at skrive variabelnavne på)

let FirstName = "Marie-Luise"   // ML is sting 
let DogName = "Balou"          // Balou is sting        

let marieluiseAge = 25;     // variabel, den kan ændres. // 25 is number
let balouAge = 12;          // variabel til balous alder

// Man kan have forskellige age variabler. Den skal bare kaldes forskelligt

let marieLuiseAge = 25;
let BalouAge = 12;

marieluiseAge++;  // øger marieluiseAge med 1 

console.log(`Jeg hedder ${FirstName} og jeg er (snart) ${marieluiseAge} år gammel.`);
console.log(`Jeg har en hund der hedder ${DogName} og han er ${balouAge} år gammel.`);


// function
    function greetings() {
         console.log("Wazzzzzzzzup!");
    }

    greetings();

// function med numbers
    function addNumbers(num1, num2) {
         const sum = num1 + num2;
         return sum;                    // husker/gemmer på resultatet
    }
    const result = addNumbers(13,20)
    console.log(result);                // viser resultatet i console

// arrow function
    () => // arrow function (funtion with and without parameters)
          // funtion () og ()=> er det samme
    {

    }

// Betingelser
