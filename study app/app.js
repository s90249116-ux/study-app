// app.js

// DARK MODE

function toggleMode(){
    document.body.classList.toggle("light");
}

// SEARCH SUBJECTS

function searchSubjects(){

    let input =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

    let cards =
    document.querySelectorAll(".subject-card");

    cards.forEach(card=>{

        let text =
        card.innerText.toLowerCase();

        if(text.includes(input)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }

    });
}



// QUIZ SYSTEM

let score = 0;

function correctAnswer(){

    score += 10;

    document.getElementById("score")
    .innerText =
    "Score : " + score;

    alert("Correct Answer 🎉");
}

function wrongAnswer(){

    alert("Wrong Answer ❌");
}

// STUDY TIMER

let time = 1800;
let running = false;

function startTimer(){

    if(running) return;

    running = true;

    let timerInterval = setInterval(()=>{

        let minutes =
        Math.floor(time / 60);

        let seconds =
        time % 60;

        seconds =
        seconds < 10
        ? "0" + seconds
        : seconds;

        document.getElementById("studyTimer")
        .innerText =
        minutes + ":" + seconds;

        time--;

        if(time < 0){

            clearInterval(timerInterval);

            running = false;

            alert(
            "30 Minutes Complete ✅ Take a Break!"
            );
        }

    },1000);
}

function resetTimer(){

    time = 1800;

    document.getElementById("studyTimer")
    .innerText = "30:00";

    running = false;
}

// QUIZ TIMER

let quizTime = 60;

setInterval(()=>{

    if(quizTime > 0){

        quizTime--;

        document.getElementById("quizTimer")
        .innerText =
        "Quiz Timer : " + quizTime + "s";

    }

},1000);

// AI ASSISTANT

function askAI(){

    let input =
    document.getElementById("aiInput")
    .value
    .toLowerCase();

    let response = "";

    if(input.includes("math")){

        response =
        "Mathematics is the study of numbers, equations and geometry.";

    }

    else if(input.includes("science")){

        response =
        "Science explains the natural world through experiments.";

    }

    else if(input.includes("physics")){

        response =
        "Physics studies motion, gravity, force and energy.";

    }

    else if(input.includes("coding")){

        response =
        "Coding means writing instructions for computers.";

    }

    else if(input.includes("chemistry")){

        response =
        "Chemistry studies elements, compounds and chemical reactions.";

    }

    else{

        response =
        "AI Summary : Study daily, revise notes and practice quizzes regularly.";

    }

    document.getElementById("aiResponse")
    .innerText = response;
}




//notes
function downloadPDF(subject) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    let content = "";

    if(subject === "biology") {
        content = `
BIOLOGY NOTES

1. Cell is the basic unit of life.
2. Two types: Prokaryotic and Eukaryotic.
3. Photosynthesis:
   CO2 + H2O -> Glucose + Oxygen
4. Human Systems:
   - Digestive
   - Respiratory
   - Circulatory
5. DNA carries genetic information.
        `;
    }

    else if(subject === "chemistry") {
        content = `
CHEMISTRY NOTES

1. Matter has 3 states: Solid, Liquid, Gas
2. Atom = Protons + Neutrons + Electrons
3. Chemical Reactions:
   2H2 + O2 -> 2H2O
4. Acids give H+ ions
5. Bases give OH- ions
        `;
    }

    else if(subject === "physics") {
        content = `
PHYSICS NOTES

1. Speed = Distance / Time
2. F = m × a (Newton's 2nd Law)
3. Ohm's Law: V = I × R
4. Light Reflection and Refraction
5. Electricity is flow of charge
        `;
    }

    else if(subject === "math") {
        content = `
MATH NOTES

1. Algebra: 2x + 3 = 7
2. Triangle sum = 180°
3. Circle Area = πr²
4. Mean = Average
5. Integers include negative numbers
        `;
    }

    doc.setFont("helvetica");
    doc.setFontSize(12);
    doc.text(content, 10, 10);

    doc.save(subject + "_notes.pdf");
}