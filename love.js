// ❤️ Rain Hearts

const heartContainer = document.querySelector(".heartRain");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration = (6 + Math.random() * 5) + "s";

    heart.style.fontSize = (14 + Math.random() * 18) + "px";

    heartContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 11000);

}

setInterval(createHeart, 500);


// ❤️ Pulse Animation

const loveText = document.getElementById("loveText");

setInterval(() => {

    loveText.animate(

        [

            { transform: "scale(1)" },

            { transform: "scale(1.06)" },

            { transform: "scale(1)" }

        ],

        {

            duration: 1200

        }

    );

}, 2200);


// ❤️ Continue Button

const continueBtn = document.getElementById("continueLove");

setTimeout(() => {

    continueBtn.style.opacity = "1";

    continueBtn.style.pointerEvents = "auto";

}, 4000);


// ❤️ Next Page

continueBtn.onclick = () => {

    window.location.href = "story.html";

};