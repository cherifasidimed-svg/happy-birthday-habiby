// ⭐ Stars Background

const stars = document.querySelector(".stars");

for(let i = 0; i < 180; i++){

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";

    star.style.top = Math.random() * 100 + "%";

    star.style.opacity = Math.random();

    star.style.animationDelay = Math.random() * 2 + "s";

    stars.appendChild(star);

}

// ❤️ Floating Hearts

setInterval(()=>{

    const heart = document.createElement("div");

    heart.innerHTML = "❤";

    heart.classList.add("heart");

    heart.style.left = Math.random()*100+"vw";

    heart.style.fontSize=(14+Math.random()*18)+"px";

    heart.style.animationDuration=(5+Math.random()*4)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

},500);


// 🎉 Replay

document.getElementById("replay").onclick=()=>{

    window.location.href="index.html";

};