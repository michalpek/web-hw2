
const singersContainer = document.getElementById("singers-container");
const statusText = document.getElementById("filter-status");
const currentYear = new Date().getFullYear();


function createSingerCard(singer) {

    const article = document.createElement("article");
    article.className = "singer-card";

    const title = document.createElement("h2");
    title.textContent = singer.name;

    const age = currentYear - singer.year;
    let genderText = "זמר";
    if (singer.gentar === "female") {
        genderText = "זמרת";
    }

    const info = document.createElement("p");
    info.className = "meta-info";
    info.textContent = genderText + " | שנת לידה: " + singer.year + " | גיל: " + age;

    const description = document.createElement("p");
    description.className = "description";
    description.textContent = singer.descripsion;

    const img = document.createElement("img");
    img.src = singer.pic;
    img.alt = singer.name;
    img.width = 200;
    img.height = 200;

    article.appendChild(title);
    article.appendChild(info);
    article.appendChild(description);
    article.appendChild(img);

    singersContainer.appendChild(article);
}

function displaySingers(singersList, label) {
    singersContainer.innerHTML = "";

    statusText.textContent = label + " (" + singersList.length + ")";

    for (let i = 0; i < singersList.length; i++) {
        createSingerCard(singersList[i]);
    }
}

function updateActiveButton(activeId) {
    const allButtons = document.querySelectorAll(".filter-btn");
    for (let i = 0; i < allButtons.length; i++) {
        allButtons[i].classList.remove("active");
    }
    document.getElementById(activeId).classList.add("active");
}


function filterAll() {
    updateActiveButton("btn-all");
    displaySingers(singers, "כל הזמרים והזמרות");
}

function filterFemales() {
    updateActiveButton("btn-females");
    const result = singers.filter(function(singer) {
        return singer.gentar === "female";
    });
    displaySingers(result, "זמרות");
}

function filterMales() {
    updateActiveButton("btn-males");
    const result = singers.filter(function(singer) {
        return singer.gentar === "male";
    });
    displaySingers(result, "זמרים");
}

function filterUnder30() {
    updateActiveButton("btn-under-30");
    const result = singers.filter(function(singer) {
        const age = currentYear - singer.year;
        return age < 30;
    });
    displaySingers(result, "מתחת לגיל 30");
}

function filterMalesOver30() {
    updateActiveButton("btn-males-over-30");
    const result = singers.filter(function(singer) {
        const age = currentYear - singer.year;
        return singer.gentar === "male" && age > 30;
    });
    displaySingers(result, "זמרים מעל גיל 30");
}

function filterFemalesOver28() {
    updateActiveButton("btn-females-over-28");
    const result = singers.filter(function(singer) {
        const age = currentYear - singer.year;
        return singer.gentar === "female" && age > 28;
    });
    displaySingers(result, "זמרות מעל גיל 28");
}

document.getElementById("btn-all").addEventListener("click", filterAll);
document.getElementById("btn-females").addEventListener("click", filterFemales);
document.getElementById("btn-males").addEventListener("click", filterMales);
document.getElementById("btn-under-30").addEventListener("click", filterUnder30);
document.getElementById("btn-males-over-30").addEventListener("click", filterMalesOver30);
document.getElementById("btn-females-over-28").addEventListener("click", filterFemalesOver28);

filterAll();
