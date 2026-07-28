const questions = [
{
question:"HTML stands for?",
options:[
"High Text Machine Language",
"Hyper Text Markup Language",
"Home Tool Markup Language",
"Hyper Transfer Machine Language"
],
answer:1
},

{
question:"Which command is used to push code to github?",
options:[
"git clone",
"git push",
"git pull",
"git status"
],
answer:2
},

{
question:"CSS is mainly used for?",
options:[
"Programming",
"Database",
"Networking",
"Styling"
],
answer:3
},

{
question:"Which company developed Java?",
options:[
"Sun Microsystems",
"Google",
"Microsoft",
"Apple"
],
answer:0
},

{
question:"Which command is used to view running Docker containers?",
options:[
"docker images",
"docker ps",
"docker build",
"docker run"
],
answer:1
},

{
question:"Which command is used to create a Kubernetes deployment?",
options:[
"kubectl run",
"kubectl create deployment",
"kubectl expose",
"kubectl apply"
],
answer:1
},

{
question:"Which file contains Jenkins pipeline code?",
options:[
"Dockerfile",
"pipeline.yml",
"Jenkinsfile",
"build.gradle"
],
answer:2
},

{
question:"Which Git command is used to download a repository?",
options:[
"git clone",
"git commit",
"git push",
"git merge"
],
answer:0
},

{
question:"Which command is used to check Kubernetes pods?",
options:[
"kubectl get pods",
"kubectl get nodes",
"kubectl describe pod",
"kubectl logs"
],
answer:0
},

{
question:"Docker is mainly used for?",
options:[
"Gaming",
"Networking",
"Containerization",
"Database"
],
answer:2
}
];
let currentQuestion = 0;
let score = 0;

function loadQuestion(){

document.getElementById("question").innerHTML =
questions[currentQuestion].question;

let output="";

for(let i=0;i<4;i++)
{
output +=
"<input type='radio' name='option' value='"+i+"'> "
+ questions[currentQuestion].options[i] +
"<br><br>";
}

document.getElementById("options").innerHTML = output;

}

loadQuestion();

function nextQuestion(){

let answer =
document.querySelector("input[name='option']:checked");

if(answer==null){
alert("Select an answer");
return;
}

if(Number(answer.value)==questions[currentQuestion].answer){
score++;
}

currentQuestion++;

if(currentQuestion<questions.length){

loadQuestion();

}
else{

localStorage.setItem("score",score);

window.location.href="result.html";

}

}