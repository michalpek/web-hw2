// קבלת האלמנטים מה-HTML
const singersContainer = document.getElementById("singers-container");
const statusText = document.getElementById("filter-status");
const currentYear = new Date().getFullYear();

// פונקציה 1: יצירת כרטיס זמר בודד בעזרת document.createElement
function createSingerCard(singer) {
    // א. יצירת תגית article
    const article = document.createElement("article");
    article.className = "singer-card";

    // ב. כותרת H2 עם שם הזמר
    const title = document.createElement("h2");
    title.textContent = singer.name;

    // שורת פרטים: מגדר, שנת לידה וגיל
    const age = currentYear - singer.year;
    let genderText = "זמר";
    if (singer.gentar === "female") {
        genderText = "זמרת";
    }

    const info = document.createElement("p");
    info.className = "meta-info";
    info.textContent = genderText + " | שנת לידה: " + singer.year + " | גיל: " + age;

    // ג. פיסקה עם תיאור קורות החיים של הזמר
    const description = document.createElement("p");
    description.className = "description";
    description.textContent = singer.descripsion;

    // ד. תמונה עם קישור מהמערך, ALT של שם הזמר וגודל 200x200
    const img = document.createElement("img");
    img.src = singer.pic;
    img.alt = singer.name;
    img.width = 200;
    img.height = 200;

    // הוספת האלמנטים לתוך הכרטיס
    article.appendChild(title);
    article.appendChild(info);
    article.appendChild(description);
    article.appendChild(img);

    // ה. הוספת הכרטיס לתוך ה-section בדף
    singersContainer.appendChild(article);
}

// פונקציה 2: הצגת רשימת כרטיסים על המסך
function displaySingers(singersList, label) {
    // ב. ניקוי התוכן הקיים
    singersContainer.innerHTML = "";

    // עדכון טקסט הסטטוס למעלה
    statusText.textContent = label + " (" + singersList.length + ")";

    // ג. מעבר על המערך ויצירת כרטיס לכל זמר
    for (let i = 0; i < singersList.length; i++) {
        createSingerCard(singersList[i]);
    }
}

// פונקציית עזר לסימון הכפתור הפעיל
function updateActiveButton(activeId) {
    const allButtons = document.querySelectorAll(".filter-btn");
    for (let i = 0; i < allButtons.length; i++) {
        allButtons[i].classList.remove("active");
    }
    document.getElementById(activeId).classList.add("active");
}

// --- פונקציות הסינון עבור 6 הכפתורים ---

// 1. כל הזמרים
function filterAll() {
    updateActiveButton("btn-all");
    displaySingers(singers, "כל הזמרים והזמרות");
}

// 2. זמרות בלבד
function filterFemales() {
    updateActiveButton("btn-females");
    const result = singers.filter(function(singer) {
        return singer.gentar === "female";
    });
    displaySingers(result, "זמרות");
}

// 3. זמרים בלבד
function filterMales() {
    updateActiveButton("btn-males");
    const result = singers.filter(function(singer) {
        return singer.gentar === "male";
    });
    displaySingers(result, "זמרים");
}

// 4. מתחת לגיל 30
function filterUnder30() {
    updateActiveButton("btn-under-30");
    const result = singers.filter(function(singer) {
        const age = currentYear - singer.year;
        return age < 30;
    });
    displaySingers(result, "מתחת לגיל 30");
}

// 5. זמרים מעל גיל 30
function filterMalesOver30() {
    updateActiveButton("btn-males-over-30");
    const result = singers.filter(function(singer) {
        const age = currentYear - singer.year;
        return singer.gentar === "male" && age > 30;
    });
    displaySingers(result, "זמרים מעל גיל 30");
}

// 6. זמרות מעל גיל 28
function filterFemalesOver28() {
    updateActiveButton("btn-females-over-28");
    const result = singers.filter(function(singer) {
        const age = currentYear - singer.year;
        return singer.gentar === "female" && age > 28;
    });
    displaySingers(result, "זמרות מעל גיל 28");
}

// חיבור הכפתורים לאירועי לחיצה
document.getElementById("btn-all").addEventListener("click", filterAll);
document.getElementById("btn-females").addEventListener("click", filterFemales);
document.getElementById("btn-males").addEventListener("click", filterMales);
document.getElementById("btn-under-30").addEventListener("click", filterUnder30);
document.getElementById("btn-males-over-30").addEventListener("click", filterMalesOver30);
document.getElementById("btn-females-over-28").addEventListener("click", filterFemalesOver28);

// הצגת כל הזמרים בטעינת הדף
filterAll();
