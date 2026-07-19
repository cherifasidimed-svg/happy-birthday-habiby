const title = document.getElementById("mainText");
const sub = document.getElementById("subText");
const btn = document.getElementById("continueBtn");

const scenes = [

{
title:"sabeg ybde2 the...",
text:""
},

{
title:"ndorak t3rv rwaye.",
text:""
},

{
title:"wlh l3a8ym le nbghyk w the la chwey mn yaser mn l3eze ly viye lak.",
text:""
},

{
title:"ly chy netkhamem b rwaye n3dlhlk rayt the huwe chbeh chy khususan nk u will be the best computer scientist.. .",
text:"This website isn't just a gift... it's our story. ❤️"
}

];

let index = 0;

function showScene(){

title.style.opacity=0;
title.style.transform="translateY(20px)";

sub.style.opacity=0;

setTimeout(()=>{

title.innerHTML=scenes[index].title;

sub.innerHTML=scenes[index].text;

title.style.opacity=1;
title.style.transform="translateY(0)";

sub.style.opacity=1;

},700);

}

showScene();

setInterval(()=>{

if(index<scenes.length-1){

index++;

showScene();

}else{

btn.style.opacity=1;
btn.style.pointerEvents="auto";

}

},3000);

btn.onclick=()=>{

window.location.href="reasons.html";

}