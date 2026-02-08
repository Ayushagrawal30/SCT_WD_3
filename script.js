const quizData = [
    {
        type: "single",
        question: "Which language is used for web apps?",
        options: ["Python", "Java", "JavaScript", "C++"],
        answer: "JavaScript"
    },
    {
        type: "multiple",
        question: "Select frontend technologies:",
        options: ["HTML", "CSS", "Node.js", "JavaScript"],
        answer: ["HTML", "CSS", "JavaScript"]
    },
    {
        type: "fill",
        question: "Fill in the blank: AI stands for ______ Intelligence.",
        answer: "Artificial"
    },
    {
        type: "single",
        question: "Which company developed the Python language?",
        options: ["Microsoft", "Google", "Guido van Rossum", "Apple"],
        answer: "Guido van Rossum"
    },
    {
        type: "multiple",
        question: "Which of these are programming languages?",
        options: ["HTML", "Python", "Java", "CSS"],
        answer: ["Python", "Java"]
    }
];

let currentQuestion = 0;
let score = 0;

const quiz = document.getElementById("quiz");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
    const q = quizData[currentQuestion];

    // Show Question Type
    let typeLabel = "";
    if (q.type === "single") typeLabel = "Single Choice Question";
    if (q.type === "multiple") typeLabel = "Multiple Choice Question";
    if (q.type === "fill") typeLabel = "Fill in the Blank";

    quiz.innerHTML = `
        <p><b>Question ${currentQuestion + 1} of ${quizData.length}</b></p>
        <p style="color: #4e73df;"><b>Type: ${typeLabel}</b></p>
        <h3>${q.question}</h3>
    `;

    if (q.type === "single") {
        q.options.forEach(opt => {
            quiz.innerHTML += `
                <div class="option">
                    <input type="radio" name="answer" value="${opt}"> ${opt}
                </div>`;
        });
    }

    if (q.type === "multiple") {
        q.options.forEach(opt => {
            quiz.innerHTML += `
                <div class="option">
                    <input type="checkbox" name="answer" value="${opt}"> ${opt}
                </div>`;
        });
    }

    if (q.type === "fill") {
        quiz.innerHTML += `<input type="text" id="fillAnswer" placeholder="Type your answer">`;
    }
}

function checkAnswer() {
    const q = quizData[currentQuestion];

    if (q.type === "single") {
        const selected = document.querySelector('input[name="answer"]:checked');
        if (selected && selected.value === q.answer) score++;
    }

    if (q.type === "multiple") {
        const selected = [...document.querySelectorAll('input[name="answer"]:checked')].map(e => e.value);
        if (selected.length === q.answer.length &&
            selected.every(val => q.answer.includes(val))) {
            score++;
        }
    }

    if (q.type === "fill") {
        const val = document.getElementById("fillAnswer").value.trim();
        if (val.toLowerCase() === q.answer.toLowerCase()) score++;
    }
}

nextBtn.addEventListener("click", () => {
    checkAnswer();
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        quiz.innerHTML = `
            <h2>🎉 Quiz Completed!</h2>
            <p>Your Score: <b>${score} / ${quizData.length}</b></p>
        `;
        nextBtn.style.display = "none";
    }
});

loadQuestion();
