/******************************************************************************
OPPGAVE 1

Din første oppgave er å koble denne JavaScript-filen til index.html-filen
ved å bruke en av metodene vi viste i første forelesning.

<-- Finn index.html-filen i filutforskeren og koble den til denne filen,
javascript.js
******************************************************************************/

// Løs denne oppgaven i index.html

/******************************************************************************
OPPGAVE 2

I forrige undervisning lærte vi hvordan man lager variabler som kan holde ulike
typer verdier. Lag noen variabler med følgende datatyper:
- String (tekst)
- Number (tall)
- Boolean (sann/usann)
- Array (liste)

Du kan velge hva innholdet i variablene skal være. Prøv å bruke både let og 
const når du definerer variablene.
******************************************************************************/

const myString = "hallo";
const myNumber = 69;
let myBoolean = true === !false;
const myArray = [myString, myNumber, myBoolean];
myArray.forEach(LogVariable);

function LogVariable(variable) {
    console.log(typeof variable);
}

/******************************************************************************
OPPGAVE 3

Prøv ut noen av operatorene vi så på i forrige forelesning:
- Matematiske operatorer: +, -, /, *
- Forkortede operatorer: ++, --, +=, -=

Skriv noen eksempler der du tester disse operatorene.
******************************************************************************/

let num = 0;
LogNum();
// +
num = myArray.length + 1;
LogNum();
// -
num = myNumber - 138;
LogNum();
// /
num = myArray.length / myString.length;
LogNum();
// *
num = 2 * 2;
LogNum();
// ++
num++;
LogNum();
// --
num--;
LogNum();
// +=
num += 44;
LogNum();
// -=
num -= 4;
LogNum();

function LogNum() {
    console.log("num === " + num.toString());
}

/******************************************************************************
OPPGAVE 4

Skriv en IF/ELSE-betingelse som sjekker følgende:
1. At userName ikke er tom ("").
2. At userAge er 18 eller eldre.
3. At userIsBlocked er false.

(TIPS: Bruk && (logisk OG) for å sjekke alle tre betingelsene i én IF-setning.)

- Hvis alle disse betingelsene er oppfylt, skal du sette variabelen
userIsLoggedIn til true og goToPage til "/home". Deretter skriver du ut en 
velkomstmelding med console.log.

- Hvis noen av betingelsene IKKE er oppfylt, skal du skrive ut en feilmelding
med console.log.

Prøv å endre verdiene på variablene for å sikre at IF/ELSE-setningen din 
håndterer alle tilfeller korrekt.
******************************************************************************/

let userName = "";
let userAge = 18;
let userIsLoggedIn = false;
let userIsBlocked = false;
let goToPage = "";

const validUserName = userName != "";
const validUserAge = userAge >= 18;
if (validUserName && validUserAge && !userIsBlocked) {
    userIsLoggedIn = true;
    goToPage = "/home";
    console.log("en velkomstmelding med console.log");
} else {
    const errorMessages = [];
    if (!validUserName) errorMessages.push(`\"${userName}\" is not a valid username.`);
    if (!validUserAge) errorMessages.push(`${userAge} is not a valid age.`);
    if (userIsBlocked) errorMessages.push("User is blocked.");
    console.log("en feilmelding med console.log:\n> " + errorMessages.join("\n> "));
}

/******************************************************************************
OPPGAVE 5

Lag en variabel kalt userTitle og sett innholdet til å være:
- "Mr." hvis userMale er true, eller
- "Mrs." hvis userMale er false.

Bruk en ternary conditional for dette:

const variabel = betingelse ? "hvis sann" : "hvis usann";

Prøv å endre userMale til både true og false og bruk console.log for å sjekke
at betingelsen din fungerer som den skal.
******************************************************************************/

const userMale = false;
const userTitle = userMale ? "Mr." : "Mrs.";
console.log(userTitle);
