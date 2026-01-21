// 1. DATA: This is our "Database" of questions const questions = [
{
question: "Which language runs in a web browser?",
answer: [
{ text: "Java", correct: false },
{ text: "C", correct: false },
{ text: "JavaScript", correct: true }
]
},
{

question: "what Does CSS stand for?",
answer: [
{ text: "Computing Style sheet", correct: false},
{ text: "Cascading style sheet", correct: true},
{ text: "Creative Style System",correct: false },
]
},
{
question: Which HTML tag is used t link a javascript file?",
answer: [
{ text: "<js>",correct: false },
{ text: "<script>",correct: true },
{ text: "<javascript>",correct: false },
];

//2. SELECTION: Grabing element from the html (the dom)
const questionElement = document.getElementById("question")
const answerButtons = document.getElementById("answer-buttons");
const nextButtons = document.getElementById("next-btn");

//3. STATE: Variables that track the progress of the game
let currentQuestionIndex = 0;
let score = 0;

//4.START: the function that initialize the quiz function startQuiz() {
currentQuestionIndex = 0;
score = 0;
nextButtons=.innerText = "Next Question";
ShowQuestion();
}

//5. DISPLAY: this render the question and the answer buttons
funtion showQuestion() {
resetState();
let currentQuestion = question[currentQuestionIndex];
questionElement.innerText = currentQuestion.question;

currentQuestion.answer.forEach(answer=> {
const button = document.createelement("button");
button.innerText = answer.text;
button.classList.add("btn");

if (answer.correct){
button,dataset.correct = answer.correct;
}

button.addEventListener("click",selectAnswer);
answerButton.appendChild(button);
});
}

//6.Reset: cleans the UI before showing a new question
function resetState() {
nextButton.style.dispaly = "none";
while (answerButton.firstChild) {
answerButtons.removeChild(answerButtons.firstChild);
}
}

//7. Logic: What happens when a user clicks an answer
function selectAnswer(e) {
const selectedBtn = e.target;
const isCorrect = selectedBtn.dataset.correct === "true";

if (iscorrect) {
selectedBtn.style.backgroundColor = "#9aeabc";
score++;
}else {
selectedbtn.style.backgroundColor = "#ff9393";
}

Array.from(answerButton.children).forEach(button => {
button.disabled = true;
if(button.dataset.correct ==="True") {
button.style.backgroundColor = "#9aeabc";
}
