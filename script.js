const quiz = [
  {
    country: "South Africa",
    flag: "🇿🇦",
    question: "What is the capital of South Africa?",
    options: ["Cape Town", "Johannesburg", "Pretoria", "Durban"],
    answer: "Pretoria",
    fact: "South Africa has 11 official languages.",
    video: "https://www.youtube.com/watch?v=1YJzF2X3A8Q"
  },
  {
    country: "Kenya",
    flag: "🇰🇪",
    question: "What is Kenya famous for?",
    options: ["Pyramids", "Safaris", "Snow Mountains", "Deserts only"],
    answer: "Safaris",
    fact: "Kenya is known for the Great Migration.",
    video: "https://www.youtube.com/watch?v=5qap5aO4i9A"
  },
  {
    country: "Nigeria",
    flag: "🇳🇬",
    question: "What is Nigeria's largest city?",
    options: ["Abuja", "Lagos", "Kano", "Ibadan"],
    answer: "Lagos",
    fact: "Nigeria is Africa’s most populous country.",
    video: "https://www.youtube.com/watch?v=3JZ_D3ELwOQ"
  },
  {
    country: "Egypt",
    flag: "🇪🇬",
    question: "Which river runs through Egypt?",
    options: ["Amazon", "Nile", "Congo", "Zambezi"],
    answer: "Nile",
    fact: "The Nile is one of the longest rivers in the world.",
    video: "https://www.youtube.com/watch?v=Z3cY4g5K2kQ"
  },
  {
    country: "Ghana",
    flag: "🇬🇭",
    question: "What is Ghana known for?",
    options: ["Gold", "Oil only", "Ice", "Snow"],
    answer: "Gold",
    fact: "Ghana was called the Gold Coast.",
    video: "https://www.youtube.com/watch?v=JGwWNGJdvx8"
  }
];

let current = 0;
let score = 0;
let time = 15;
let timer;

function loadQuestion() {
    clearInterval(timer);
    time = 15;
    document.getElementById("time").innerText = time;

    timer = setInterval(() => {
        time--;
        document.getElementById("time").innerText = time;

        if (time === 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);

    let q = quiz[current];

    document.getElementById("flag").innerText = q.flag;
    document.getElementById("question").innerText = q.question;

    document.getElementById("fact").innerText = "💡 " + q.fact;
    document.getElementById("video").innerText = "▶ Watch video about " + q.country;
    document.getElementById("video").href = q.video;

    let optionsHTML = "";

    q.options.forEach(opt => {
        optionsHTML += `
        <button class="btn btn-gold" onclick="checkAnswer('${opt}')">
            ${opt}
        </button>`;
    });

    document.getElementById("options").innerHTML = optionsHTML;
}

function checkAnswer(answer) {
    let q = quiz[current];

    if (answer === q.answer) {
        score++;
        document.getElementById("score").innerText = score;
        document.getElementById("correctSound").play();
    } else {
        document.getElementById("wrongSound").play();
    }

    nextQuestion();
}

function nextQuestion() {
    current++;

    if (current >= quiz.length) {
        alert("Quiz finished! Your score: " + score);
        current = 0;
        score = 0;
        document.getElementById("score").innerText = score;
    }

    loadQuestion();
}

