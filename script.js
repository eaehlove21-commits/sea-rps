const choices = ["海帶","章魚","鯊魚"];
const emoji = {"海帶":"🌿","章魚":"🐙","鯊魚":"🦈"};
const winnerMap = {"海帶":"鯊魚","鯊魚":"章魚","章魚":"海帶"};
let userScore = 0, compScore = 0;

const resultText = document.getElementById("resultText");
const scoreText = document.getElementById("scoreText");
const scoreTextComp = document.getElementById("scoreTextComp");
const buttons = document.querySelectorAll(".choice");
const resetBtn = document.getElementById("resetBtn");

const winSound = document.getElementById("winSound");
const loseSound = document.getElementById("loseSound");
const drawSound = document.getElementById("drawSound");

buttons.forEach(btn => btn.addEventListener("click", () => play(btn.dataset.choice)));
resetBtn.addEventListener("click", resetGame);

function play(userChoice){
  const compChoice = choices[Math.floor(Math.random()*choices.length)];
  let result;
  if(userChoice===compChoice){
    result="平手 🤝";
    drawSound.currentTime = 0; drawSound.play().catch(()=>{});
  } else if(winnerMap[userChoice]===compChoice){
    result="你贏了 🎉";
    userScore++;
    winSound.currentTime = 0; winSound.play().catch(()=>{});
  } else {
    result="你輸了 💦";
    compScore++;
    loseSound.currentTime = 0; loseSound.play().catch(()=>{});
  }
  resultText.innerHTML = `你：${userChoice}${emoji[userChoice]}　VS　電腦：${compChoice}${emoji[compChoice]}<br><strong>${result}</strong>`;
  scoreText.innerText = `你：${userScore}`;
  scoreTextComp.innerText = `電腦：${compScore}`;
}

function resetGame(){
  userScore=0; compScore=0;
  resultText.innerText = "請出拳！";
  scoreText.innerText = "你：0";
  scoreTextComp.innerText = "電腦：0";
}

// simple share: copies current URL (useful after deploying)
function shareGame(){
  if(navigator.share){
    navigator.share({
      title: '海帶拳',
      text: '來玩海帶拳！',
      url: location.href
    }).catch(()=>{});
  } else {
    // fallback: copy link
    navigator.clipboard.writeText(location.href).then(()=>{ alert('連結已複製，貼給朋友就能玩！'); });
  }
}
