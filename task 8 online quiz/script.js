// Show Student Name
document.getElementById("studentName").textContent =
localStorage.getItem("studentName") || "Student";

// Questions
const questions = [
{
question:"1. HTML stands for?",
answers:["Hyper Text Markup Language","High Text Machine Language","Hyper Transfer Markup Language","Home Tool Markup Language"],
correct:0
},
{
question:"2. Which language is used for styling web pages?",
answers:["HTML","CSS","Python","Java"],
correct:1
},
{
question:"3. Which language is used to make a website interactive?",
answers:["C","Java","JavaScript","PHP"],
correct:2
},
{
question:"4. Which HTML tag inserts an image?",
answers:["<img>","<image>","<picture>","<src>"],
correct:0
},
{
question:"5. JavaScript was developed by?",
answers:["Google","Microsoft","Netscape","Apple"],
correct:2
},
{
question:"6. CSS stands for?",
answers:["Computer Style Sheets","Creative Style Sheets","Cascading Style Sheets","Colorful Style Sheets"],
correct:2
},
{
question:"7. Which tag creates a hyperlink?",
answers:["<a>","<link>","<href>","<url>"],
correct:0
},
{
question:"8. Which keyword declares a variable?",
answers:["int","String","let","define"],
correct:2
},
{
question:"9. JavaScript single-line comment is?",
answers:["<!-- -->","//","##","**"],
correct:1
},
{
question:"10. Which function displays a popup?",
answers:["console.log()","prompt()","alert()","print()"],
correct:2
}
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = -1;

document.getElementById("totalQuestions").textContent = questions.length;

function loadQuestion(){

selectedAnswer = -1;

document.getElementById("currentQuestion").textContent = currentQuestion + 1;

document.getElementById("question").textContent =
questions[currentQuestion].question;

const answerBox = document.getElementById("answers");

answerBox.innerHTML = "";

questions[currentQuestion].answers.forEach(function(answer,index){

const btn = document.createElement("button");

btn.textContent = answer;

btn.onclick = function(){

selectedAnswer = index;

document.querySelectorAll("#answers button").forEach(function(b){
b.style.background="#e8f0fe";
b.style.color="#000";
});

btn.style.background="#007BFF";
btn.style.color="#fff";

};

answerBox.appendChild(btn);

});

}

loadQuestion();

// Timer

let timeLeft = 60;

document.getElementById("time").textContent = timeLeft;

const timer = setInterval(function(){

timeLeft--;

document.getElementById("time").textContent = timeLeft;

if(timeLeft<=0){

clearInterval(timer);

localStorage.setItem("score",score);

window.location.href="result.html";

}

},1000);

// Next Button

document.getElementById("nextBtn").addEventListener("click",function(){

if(selectedAnswer==-1){

alert("Please select an answer.");

return;

}

if(selectedAnswer===questions[currentQuestion].correct){

score++;

}

currentQuestion++;

if(currentQuestion<questions.length){

loadQuestion();

}
else{

clearInterval(timer);

localStorage.setItem("score",score);

window.location.href="result.html";

}

});