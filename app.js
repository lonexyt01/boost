function shuffle(q){
let arr = q.a.map((t,i)=>({t,correct:i===q.c}));

arr.sort(()=>Math.random()-0.5);

let newC = arr.findIndex(x=>x.correct);

return {
q:q.q,
a:arr.map(x=>x.t),
c:newC
};
}

// LOAD TEXT
document.getElementById("introText").innerText = DATA.intro;
document.getElementById("planText").innerText = DATA.plan;
document.getElementById("slavesText").innerText = DATA.slaves;
document.getElementById("gladText").innerText = DATA.gladiators;
document.getElementById("colText").innerText = DATA.colosseum;

// QUIZ
let i=0;
let score=0;
let current;

function load(){
if(i >= QUESTIONS.length){
document.getElementById("box").innerHTML =
`<h2>Tugadi</h2><p>Ball: ${score}</p>`;
return;
}

current = shuffle(QUESTIONS[i]);

document.getElementById("box").innerHTML = `
<h3>${current.q}</h3>
${current.a.map((x,idx)=>`
<button onclick="check(${idx})">${x}</button>
`).join("")}
`;
}

function check(x){
if(x === current.c){
score += 10;
}

i++;
document.getElementById("score").innerText = "Ball: " + score;
load();
}

load();