const reasons = [

"you came into my life when I needed you the most.",

"you are the best thing that ever happened to me.",

"your voice is my favorite sound.",

"every call with you never feels long enough.",

"you always know how to make me laugh.",

"you make me feel safe.",

"I can always be myself with you.",

"you always make me feel special.",

"every little moment with you becomes a beautiful memory.",

"your happiness means everything to me.",

"the way you always try to help.",

"talking to you is the best part of my day.",

"you always make everything better.",

"you understand me without me saying a word.",

" I miss you even before we say goodbye.",

" you are my peace in this chaotic world.",

"you make my heart feel full.",

"I never get tired of hearing your voice.",

"you r a great person.",

"being with you feels like home.",

"you're my favorite person.",

"every day with you is a gift.",

"no matter what happens, I will always choose you."

];

const reasonText = document.getElementById("reasonText");
const counter = document.getElementById("counter");
const next = document.getElementById("nextReason");

let index = 0;

function showReason(){

    reasonText.style.opacity = 0;
    reasonText.style.transform = "translateY(20px)";

    setTimeout(()=>{

        reasonText.innerHTML = reasons[index];

        counter.innerHTML =
        `${String(index + 1).padStart(2,"0")} / 23`;

        reasonText.style.opacity = 1;
        reasonText.style.transform = "translateY(0)";

    },300);

}

showReason();

next.onclick = ()=>{

    index++;

    if(index < reasons.length){

        showReason();

    }else{

        window.location.href = "love.html";

    }

};