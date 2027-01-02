 
// =====================================
// 1. LISTA CELOR 50 DE PERSOANE
// =====================================
// Lista centralizată a celor 50 de persoane, folosită pentru afișare și filtrare.
const people = [
    "AMARIEI M. LUCIAN",
    "CHEPEHA H. ALEKSANDR",
    "COJOCARIU V. C. RALUCA-ȘTEFANA (RĂILEANU)",
    "FEDOROV K. MAKSYM",
    "GROSU Ș. O. PAUL-ȘTEFAN",
    "JITĂRAȘU M.A. DAVID-ALEXANDRU",
    "MĂRIAN G. ALESSANDRO-FRANCESCO",
    "NIGA D. DIANA-ELENA",
    "PLĂCINTĂ P. DAVID",
    "ROȘCA P. DAVID PETRU",
    "SIMADER R.C. ALBERT RICHARD",
    "SPĂTARIU V.I. EUSEBIU",
    "URSULEAN D. DENIS",
    "BARUS A. GEORGIANA",
    "CIMPOIEȘ V. SONIA - RIANNA",
    "CONSTANTINESCU G. TUDOR",
    "FLOREA G. ADRIAN-VLADIMIR",
    "GUIMAN E. CIPRIAN-IULIAN",
    "KALANCHA V. IOAN",
    "MOROȘAN G. THEODOR",

    "OLEINIC V. NICOLAE",
    "POP L.A. ALEXANDRU-IONUȚ",
    "SAVA C. A. IZABELA-MARIA",
    "ȘOFIAN S.M. COSMIN-IONUȚ",
    "TEODOROVICI G. SANDRA-MĂRIOARA",
    "VOLONTIRI S. STANISLAV",
    "BLANARI G. RĂZVAN",
    "COCUȚI L. ANDREI",
    "COZMIUC O. COSMIN-ALBERT",
    "GĂLBĂU R. MATEI ILIE",
    "ILASH S. NADIIA",
    "LISHMAN P. PETRO",
    "MUSCĂ A. ELENA",
    "OPREA F. DIANA-FLORENTINA",
    "RADIOLA V. VLADISLAV",
    "SAVA M. ȘTEFAN-LORIN",
    "TRYFENKO M. MAKSYM",
    "ȘOMU V. RODRIGO",
    "BRUZHA I. VASILI",
    "COJOCARIU M. CRISTINA-ELENA",

    "CURIC M.V. ALEXANDRU-VASILE",
    "GAVRILIȚA I. ARTIOM",
    "ILIE H. CIPRIAN-ALEXANDRU",
    "MANUILA V. OLEKSANDR",
    "NAIDA M. GENIFER-GEORGIANA",
    "PETCU S. MIHAI",
    "RAICU S.G. GHEORGHE-DUMITRU-ANDRE...",
    "SCHIPOR C.M. DAVID-LEONTIE",
    "UNHURIAN I. DANIIEL",
    "ȘOPÎRTOC C. ȘTEFAN"
];


// =====================================
// 2. SELECTAREA ELEMENTELOR HTML
// =====================================

const peopleTable = document.getElementById("peopleTable");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");

const loadButton = document.getElementById("loadButton");
const statusText = document.getElementById("status");

const personResult = document.getElementById("personResult");
const personImage = document.getElementById("personImage");
const personName = document.getElementById("personName");
const personEmail = document.getElementById("personEmail");
const personLocation = document.getElementById("personLocation");


// =====================================
// 3. AFIȘAREA LISTEI ÎN TABEL
// =====================================

function displayPeople(list) {

    peopleTable.innerHTML = "";

    list.forEach((person) => {

        const originalIndex = people.indexOf(person);

        const number = (originalIndex % 20) + 1;
        const group = Math.floor(originalIndex / 20) + 1;

        const row = document.createElement("tr");

        const numberCell = document.createElement("td");
        numberCell.textContent = number;

        const groupCell = document.createElement("td");
        groupCell.textContent = group;

        const nameCell = document.createElement("td");
        nameCell.textContent = person;

        row.appendChild(numberCell);
        row.appendChild(groupCell);
        row.appendChild(nameCell);

        peopleTable.appendChild(row);
    });

    resultCount.textContent =
        "Persoane afișate: " + list.length + " din " + people.length;
}


// =====================================
// 4. FUNCȚIA DE CĂUTARE
// =====================================

searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value
        .toLowerCase()
        .trim();

    const filteredPeople = people.filter((person, index) => {

        const number = String((index % 20) + 1);
        const group = String(Math.floor(index / 20) + 1);

        return (
            person.toLowerCase().includes(searchValue) ||
            number.includes(searchValue) ||
            group.includes(searchValue)
        );
    });

    displayPeople(filteredPeople);
});


// =====================================
// 5. CONECTAREA LA RANDOM USER API
// =====================================

async function loadRandomPerson() {

    console.log("Pornire cerere API...");

    loadButton.disabled = true;

    statusText.textContent = "Se încarcă datele...";
    personResult.style.display = "none";

    try {

        const response = await fetch("https://randomuser.me/api/");

        if (!response.ok) {
            throw new Error("Eroare la conectarea cu API-ul!");
        }

        const data = await response.json();

        console.log("Date JSON primite:", data);

        const person = data.results[0];

        const fullName =
            person.name.first + " " + person.name.last;

        personName.textContent = fullName;

        personEmail.textContent =
            "Email: " + person.email;

        personLocation.textContent =
            "Oraș: " + person.location.city +
            ", " + person.location.country;

        personImage.src = person.picture.large;

        personImage.alt = "Fotografie pentru " + fullName;

        personResult.style.display = "block";

        statusText.textContent = "Persoana a fost încărcată cu succes!";

    } catch (error) {

        console.error("Eroare API:", error);

        statusText.textContent =
            "Nu s-au putut încărca datele. Verifică internetul și încearcă din nou.";

    } finally {

        loadButton.disabled = false;

        console.log("Cererea API s-a încheiat.");
    }
}


// =====================================
// 6. BUTONUL PENTRU API
// =====================================

loadButton.addEventListener("click", loadRandomPerson);


// =====================================
// 7. AFIȘAREA INIȚIALĂ A LISTEI
// =====================================

displayPeople(people);

console.log("Aplicația a fost pornită!");


