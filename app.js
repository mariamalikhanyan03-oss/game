const questions = [
  {
    question: "Հայաստանի մայրաքաղաքը ո՞րն է։",
    answers: ["Գյումրի", "Վանաձոր", "Երևան", "Կապան"],
    correct: "Երևան"
  },
  {
    question: "Քանի՞ օր կա մեկ շաբաթում։",
    answers: ["5", "6", "7", "8"],
    correct: "7"
  },
  {
    question: "Ո՞ր մոլորակն է կոչվում Կարմիր մոլորակ։",
    answers: ["Վեներա", "Մարս", "Յուպիտեր", "Սատուրն"],
    correct: "Մարս"
  },
  {
    question: "Ո՞վ է գրել «Հարի Փոթեր» գրքերը։",
    answers: ["Ջ. Կ. Ռոուլինգ", "Սթիվեն Քինգ", "Տոլկին", "Դան Բրաուն"],
    correct: "Ջ. Կ. Ռոուլինգ"
  },
  {
    question: "5 × 8 = ?",
    answers: ["35", "40", "45", "50"],
    correct: "40"
  },
  {
    question: "Ո՞ր կենդանին է համարվում անտառի արքան։",
    answers: ["Արջ", "Գայլ", "Առյուծ", "Վագր"],
    correct: "Առյուծ"
  },
  {
    question: "Ո՞րն է աշխարհի ամենամեծ օվկիանոսը։",
    answers: ["Հնդկական", "Ատլանտյան", "Խաղաղ", "Հյուսիսային սառուցյալ"],
    correct: "Խաղաղ"
  },
  {
    question: "HTML-ը հիմնականում ինչի՞ համար է օգտագործվում։",
    answers: ["Խաղեր ստեղծելու", "Կայքերի կառուցվածք ստեղծելու", "Նկարներ խմբագրելու", "Վիդեո մոնտաժելու"],
    correct: "Կայքերի կառուցվածք ստեղծելու"
  },
  {
    question: "Ո՞ր թվականին է Հայաստանը հռչակել անկախությունը։",
    answers: ["1988", "1990", "1991", "1993"],
    correct: "1991"
  },
  {
    question: "JavaScript-ում ո՞ր մեթոդն է օգտագործվում զանգվածի դասավորման համար։",
    answers: ["filter()", "map()", "sort()", "find()"],
    correct: "sort()"
  }
];





let n = 0;
let money = [5000, 10000, 20000, 40000, 80000, 160000, 320000, 640000, 1250000, 2500000];


function render(questions) {
  questions = questions.sort(() => Math.random() - 0.5);

    document.getElementById("row").innerHTML = "";

    let h1 = document.createElement("h1");
    h1.innerHTML = questions[n].question;
    document.getElementById("row").append(h1);

    questions[n].answers.forEach(element => {
        let p = document.createElement("p");
        p.innerHTML = element;
        document.getElementById("row").append(p);

        p.onclick = function () {
         p.onclick=document.getElementById('audioPlayer').play()
            if (element === questions[n].correct) {
              
               p.style.backgroundColor = "green"
              setTimeout(() => {

                n++
              if (n < questions.length) {
                render(questions);
            }  else {
                alert(`շնորհավորում եմ դու շահեցիր ${money[n-1]} դրամ`);
            }
          
              }, 5000)
            } else {
                p.style.backgroundColor = "red"
                setTimeout(() => {
        
                    {
                        alert("Խաղն ավարտվեց, դու շահեցիր " + (n > 0 ? money[n - 1] : 0) + " դրամ");
                        n=0
                        render(questions)
                    }
                }, 5000)

            }
           
           
          }
    });
}

render(questions);

document.getElementById("but").addEventListener("click", function() {

    let correctAnswer = questions[n].correct;
    let incorrectAnswers = questions[n].answers.filter(answer => answer !== correctAnswer);
    let randomIncorrectAnswer = incorrectAnswers[Math.floor(Math.random() * incorrectAnswers.length)];
    let answersToShow = [correctAnswer, randomIncorrectAnswer].sort(() => Math.random() - 0.5);


    document.getElementById("row").innerHTML = "";
    let h1 = document.createElement("h1");
    h1.innerHTML = questions[n].question;
    document.getElementById("row").append(h1);

    answersToShow.forEach(element => {
        let p = document.createElement("p");
        p.innerHTML = element;
        document.getElementById("row").append(p);
        p.onclick = function () {
            if (element === questions[n].correct) {
                p.style.backgroundColor = "green";
                setTimeout(() => {
                    n++;
                    if (n < questions.length) {
                        render(questions);
                    } else {
                        alert(`շնորհավորում եմ դու շահեցիր ${money[n-1]} դրամ`);
                    }
                  },5000);
                }else {
                p.style.backgroundColor = "red"
                setTimeout(() => {
        
                    {
                        alert(`շնորհավորում եմ դու շահեցիր ${money[n-1]} դրամ`);
                        n=0
                        render(questions)
                    }
                }, 5000)
            }
           
          }
    });
     document.getElementById("but").disabled = true
})

render(questions);

document.getElementById("but1").addEventListener("click", function() {
    let correctAnswer = questions[n].correct;
    let incorrectAnswers = questions[n].answers.filter(answer => answer !== correctAnswer);
    let randomIncorrectAnswer = incorrectAnswers[Math.floor(Math.random() * incorrectAnswers.length)];
    let answersToShow = [correctAnswer || randomIncorrectAnswer].sort(() => Math.random() - 0.5);
    alert("Ընկերոջ կարծիքը՝ " + (Math.random() < 0.5 ? correctAnswer : randomIncorrectAnswer));

     document.getElementById("but1").disabled = true
    
})

document.getElementById("but2").addEventListener("click", function() {
  let a = Math.floor(Math.random() * 100);
 let b = Math.floor(Math.random() * 100);
 let c = Math.floor(Math.random() * 100);
 let d = Math.floor(Math.random() * 100);
 let correctAnswer = questions[n].correct;
    let incorrectAnswers = questions[n].answers.filter(answer => answer !== correctAnswer);
    let randomIncorrectAnswer = incorrectAnswers[Math.floor(Math.random() * incorrectAnswers.length)];
    let answersToShow = [correctAnswer || randomIncorrectAnswer].sort((a,b,c,d) => Math.random() - 0.5);
  alert( a + " " + b + " " + c + "" + d + " "); 



   
 document.getElementById("but2").disabled = true
})

