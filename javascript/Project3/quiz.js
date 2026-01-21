const question=[
    {
      question: "Which is the largest animal in the world?",
        answers: [
            { text: "Shark", correct: false },
            { text: "Blue whale", correct: true },
            { text: "Elephant", correct: false },
            { text: "Giraffe", correct: false }
        ]
    },
    {
     question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Venus", correct: false }
        ]
    },
    {
        question: "Who invented JavaScript?",
        answers: [
            { text: "Tim Berners-Lee", correct: false },
            { text: "Brendan Eich", correct: true },
            { text: "Bill Gates", correct: false },
            { text: "Elon Musk", correct: false }
        ]
    },
    {
         question: "Which language is used for styling web pages?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: true },
            { text: "JavaScript", correct: false },
            { text: "Python", correct: false }
        ]
    },
    {
         question: "Which year was JavaScript created?",
        answers: [
            { text: "1995", correct: true },
            { text: "2000", correct: false },
            { text: "1989", correct: false },
            { text: "2010", correct: false }
        ]
    }
];

const questions=document.querySelector("#question h1");
const answers= document.querySelector(".ans");
const nextbtn=document.querySelector(".next button");

let currentquestionIndex=0;
let totalScore=0;

function startquiz(){
    currentquestionIndex=0;
    totalScore=0;
    nextbtn.innerHTML="NEXT";
    ShowQuestion();
}

function ShowQuestion(){
    resetState();
    let currentQuestion= question[currentquestionIndex];
    let questionNo=currentQuestion+1;
    questionElement.innerHTML= questionNo + "." +currentQuestion.question;
    currentQuestion.ans.forEach(answers => {
        const button=document.createElement("button");
        button.innerHTML=answers.text;
        
    });
}

