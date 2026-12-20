// =====================================
// QUESTION BANK
// Each question contains:
// Question, Option 1, Option 2, Option 3,
// Option 4, Correct Answer Index
// =====================================

var questions = {

    Physics: [

        ["What is the SI unit of force?", "Joule", "Newton", "Watt", "Pascal", 1],

        ["Which quantity is a scalar?", "Velocity", "Force", "Speed", "Displacement", 2],

        ["Which lens corrects myopia?", "Convex", "Concave", "Cylindrical", "Bifocal", 1],

        ["What is the unit of acceleration?", "m/s", "m/s²", "km/h", "Newton", 1],

        ["What is the unit of frequency?", "Hertz", "Joule", "Watt", "Volt", 0],

        ["Ohm's law is represented by?", "V = IR", "P = VI", "F = ma", "E = mc²", 0],

        ["What is the SI unit of energy?", "Watt", "Joule", "Newton", "Ampere", 1],

        ["Inertia depends on?", "Mass", "Colour", "Temperature", "Speed", 0],

        ["Sound waves in air are?", "Transverse", "Longitudinal", "Electromagnetic", "Light waves", 1],

        ["Approximate value of gravity is?", "9.8 m/s²", "3 m/s²", "15 m/s²", "1 m/s²", 0]

    ],


    Chemistry: [

        ["What is the atomic number of carbon?", "4", "6", "8", "12", 1],

        ["What is the pH of a neutral solution?", "1", "5", "7", "14", 2],

        ["A covalent bond involves?", "Transfer of electrons", "Sharing of electrons", "Loss of neutrons", "Sharing of protons", 1],

        ["What is the formula of water?", "CO2", "H2O", "O2", "NaCl", 1],

        ["A catalyst changes the?", "Reaction rate", "Atomic number", "Mass", "Density", 0],

        ["The modern periodic table is arranged by?", "Atomic mass", "Atomic number", "Density", "Colour", 1],

        ["Oxidation involves?", "Gain of electrons", "Loss of electrons", "Gain of neutrons", "No change", 1],

        ["NaCl contains which type of bond?", "Covalent", "Ionic", "Metallic", "Hydrogen", 1],

        ["Avogadro's number is approximately?", "6.022 x 10^23", "3 x 10^8", "9.8", "1.6 x 10^-19", 0],

        ["An exothermic reaction?", "Absorbs heat", "Releases heat", "Stops heat", "Absorbs light", 1]

    ],


    Mathematics: [

        ["What is the derivative of x²?", "x", "2x", "x²", "2", 1],

        ["What is sin 90°?", "0", "1", "-1", "0.5", 1],

        ["Roots of x² - 5x + 6 = 0 are?", "1, 6", "2, 3", "-2, -3", "0, 6", 1],

        ["What is log10 100?", "1", "2", "10", "100", 1],

        ["Area of a circle is?", "2πr", "πr²", "πd", "r²", 1],

        ["Probability of getting a head in a fair coin toss?", "0", "1", "1/2", "2", 2],

        ["Determinant of [[1,0],[0,1]] is?", "0", "1", "2", "-1", 1],

        ["Integral of 2x dx is?", "x² + C", "2x² + C", "x + C", "2 + C", 0],

        ["Fifth term of AP 2, 4, 6, ... is?", "8", "10", "12", "6", 1],

        ["Distance between (0,0) and (3,4) is?", "3", "4", "5", "7", 2]

    ],


    Biology: [

        ["Which is called the powerhouse of the cell?", "Nucleus", "Mitochondria", "Ribosome", "Golgi body", 1],

        ["What is the full form of DNA?", "Deoxyribonucleic acid", "Dinuclear acid", "Double nitrogen acid", "None", 0],

        ["Haemoglobin is found in?", "WBC", "RBC", "Platelets", "Neurons", 1],

        ["Photosynthesis occurs in?", "Mitochondria", "Chloroplast", "Nucleus", "Ribosome", 1],

        ["What is the functional unit of kidney?", "Neuron", "Nephron", "Alveoli", "Villi", 1],

        ["Insulin is produced by?", "Liver", "Pancreas", "Kidney", "Lungs", 1],

        ["Which tissue transports water in plants?", "Phloem", "Xylem", "Epidermis", "Cortex", 1],

        ["Mitosis produces how many daughter cells?", "One", "Two", "Three", "Four", 1],

        ["Stomata help in?", "Gas exchange", "Absorbing minerals", "Making roots", "Seed formation", 0],

        ["Enzymes are biological?", "Catalysts", "Fuels", "Vitamins", "Minerals", 0]

    ]

};


// =====================================
// GLOBAL VARIABLES
// =====================================

var studentName = "";
var studentEmail = "";

var selectedSubject = "";

var currentQuestion = 0;

var answers = [];

var score = 0;

var timeLeft = 900;

var timer = null;

var submitted = false;

var quizActive = false;

var completed = false;


// =====================================
// SECTION MANAGEMENT
// =====================================

function hideSections() {

    document.querySelectorAll(".view-section").forEach(function(section) {

        section.classList.add("hidden");

    });

}


function showLandingPage() {

    hideSections();

    document.getElementById("home").classList.remove("hidden");

    document.getElementById("about").classList.remove("hidden");

    document.getElementById("features").classList.remove("hidden");

    document.getElementById("footer").classList.remove("hidden");

}


function stopQuiz() {

    clearInterval(timer);

    timer = null;

    quizActive = false;

}


// =====================================
// NAVIGATION FUNCTIONS
// =====================================

function goHome() {

    stopQuiz();

    submitted = true;

    showLandingPage();

    window.location.hash = "home";

}


function showAbout() {

    stopQuiz();

    submitted = true;

    showLandingPage();

    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });

    window.location.hash = "about";

}


function showStudentForm() {

    stopQuiz();

    submitted = true;

    hideSections();

    document.getElementById("student").classList.remove("hidden");

    document.getElementById("footer").classList.add("hidden");

    window.location.hash = "student";

}


function showResults() {

    if (quizActive) {

        alert("Please submit your current quiz before viewing results.");

        return;

    }

    if (!completed) {

        alert("Complete a quiz to see your result.");

        return;

    }

    stopQuiz();

    submitted = true;

    hideSections();

    document.getElementById("results").classList.remove("hidden");

    document.getElementById("footer").classList.add("hidden");

    window.location.hash = "results";

}


// =====================================
// STUDENT DETAILS VALIDATION
// =====================================

function continueToSubjects() {

    studentName = document.getElementById("studentName").value.trim();

    studentEmail = document.getElementById("studentEmail").value.trim();


    // Check empty fields

    if (studentName === "" || studentEmail === "") {

        alert("Please enter your name and email.");

        return;

    }


    // Validate email

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(studentEmail)) {

        alert("Please enter a valid email address.");

        return;

    }


    // Display subject selection

    hideSections();

    document.getElementById("subjects").classList.remove("hidden");

    document.getElementById("footer").classList.add("hidden");

    window.location.hash = "subjects";

}


// =====================================
// START QUIZ
// =====================================

function startQuiz(subject) {

    // Check subject

    if (!questions[subject]) {

        alert("Invalid subject selected.");

        return;

    }


    selectedSubject = subject;

    currentQuestion = 0;

    answers = new Array(questions[subject].length).fill(-1);


    // Reset quiz variables

    score = 0;

    timeLeft = 900;

    submitted = false;

    quizActive = true;

    completed = false;


    // Display examination section

    hideSections();

    document.getElementById("exam").classList.remove("hidden");

    document.getElementById("footer").classList.add("hidden");


    // Display student and subject

    document.getElementById("subjectTitle").textContent =
        subject + " Test";

    document.getElementById("displayName").textContent =
        studentName;


    // Display first question

    displayQuestion();


    // Start timer

    updateTimerDisplay();

    clearInterval(timer);

    timer = setInterval(updateTimer, 1000);

    window.location.hash = "exam";

}


// =====================================
// DISPLAY QUESTION
// =====================================

function displayQuestion() {

    var subjectQuestions = questions[selectedSubject];

    var q = subjectQuestions[currentQuestion];

    var optionContainer = document.getElementById("options");


    // Display question number

    document.getElementById("questionNumber").textContent =
        "QUESTION " + (currentQuestion + 1) +
        " OF " + subjectQuestions.length;


    // Display question

    document.getElementById("question").textContent = q[0];


    // Update progress bar

    document.getElementById("progressBar").style.width =
        ((currentQuestion + 1) / subjectQuestions.length * 100) + "%";


    // Clear previous options

    optionContainer.innerHTML = "";


    // Display four options

    for (var i = 1; i <= 4; i++) {

        var label = document.createElement("label");

        var radio = document.createElement("input");

        radio.type = "radio";

        radio.name = "answer";

        radio.value = i - 1;


        // Restore selected answer

        radio.checked = answers[currentQuestion] === i - 1;


        label.appendChild(radio);

        label.appendChild(
            document.createTextNode(q[i])
        );

        optionContainer.appendChild(label);

    }

}


// =====================================
// SAVE ANSWER
// =====================================

function saveAnswer() {

    var selected = document.querySelector(
        'input[name="answer"]:checked'
    );

    if (selected !== null) {

        answers[currentQuestion] = Number(selected.value);

    }

}


// =====================================
// PREVIOUS QUESTION
// =====================================

function previousQuestion() {

    if (!quizActive || submitted) return;

    saveAnswer();

    if (currentQuestion > 0) {

        currentQuestion--;

        displayQuestion();

    }

}


// =====================================
// NEXT QUESTION
// =====================================

function nextQuestion() {

    if (!quizActive || submitted) return;

    saveAnswer();

    if (currentQuestion < questions[selectedSubject].length - 1) {

        currentQuestion++;

        displayQuestion();

    }

}


// =====================================
// TIMER DISPLAY
// =====================================

function updateTimerDisplay() {

    var minutes = Math.floor(timeLeft / 60);

    var seconds = timeLeft % 60;

    document.getElementById("timer").textContent =
        minutes + ":" + String(seconds).padStart(2, "0");

}


// =====================================
// COUNTDOWN TIMER
// =====================================

function updateTimer() {

    if (!quizActive || submitted) {

        clearInterval(timer);

        return;

    }


    timeLeft--;

    updateTimerDisplay();


    // Automatically submit when time is over

    if (timeLeft <= 0) {

        clearInterval(timer);

        alert("Time is over! Your test will be submitted.");

        submitQuiz();

    }

}


// =====================================
// SUBMIT QUIZ AND CALCULATE RESULT
// =====================================

function submitQuiz() {

    // Prevent repeated submission

    if (!quizActive || submitted) return;


    // Save current answer

    saveAnswer();


    // Stop timer

    clearInterval(timer);

    timer = null;

    submitted = true;

    quizActive = false;


    // Calculate score

    score = 0;

    for (var i = 0; i < questions[selectedSubject].length; i++) {

        var correctAnswer = questions[selectedSubject][i][5];

        if (answers[i] === correctAnswer) {

            score++;

        }

    }


    // Calculate percentage

    var totalQuestions = questions[allSubject].length;

    var percentage = Math.round(
        (score / totalQuestions) * 100
    );


    // Save result status

    completed = true;


    // Display results

    document.getElementById("studentResult").textContent =
        studentName + " — " + selectedSubject;

    document.getElementById("score").textContent =
        "Your Score: " + score + " out of " + totalQuestions;

    document.getElementById("percentage").textContent =
        "Percentage: " + percentage + "%";


    // Show result section

    hideSections();

    document.getElementById("results").classList.remove("hidden");

    document.getElementById("footer").classList.add("hidden");

    window.location.hash = "results";

}
