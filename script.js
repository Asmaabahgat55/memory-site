const USERNAME = "sara";
const PASSWORD = "1234";

function login() {
  const name = document.getElementById("username").value.trim().toLowerCase();
  const pass = document.getElementById("password").value.trim();
  const msg = document.getElementById("message");

  if (name === USERNAME.toLowerCase() && pass === PASSWORD) {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "memories.html";
  } else {
    msg.innerText = "الاسم أو كلمة المرور غير صحيحة ❌";
  }
}

if (window.location.pathname.endsWith("memories.html")) {
  const loggedIn = localStorage.getItem("loggedIn");
  if (!loggedIn) window.location.href = "index.html";
  else { startHearts(); playMusic(); }
}

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}

function playMusic() {
  const music = document.getElementById("bgMusic");
  if (music) { music.volume=0.4; const play=()=>music.play().catch(()=>{}); document.body.addEventListener("click",play,{once:true}); }
}

function startHearts() {
  const container = document.getElementById("hearts-container");
  setInterval(()=>{
    const heart=document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML="❤️";
    heart.style.left=Math.random()*100+"vw";
    heart.style.fontSize=(16+Math.random()*20)+"px";
    heart.style.animationDuration=(4+Math.random()*3)+"s";
    container.appendChild(heart);
    setTimeout(()=>heart.remove(),7000);
  },500);
}