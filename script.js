const stars = document.querySelector(".stars");

for (let i = 0; i < 180; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    star.style.animationDuration = (2 + Math.random() * 4) + "s";
    star.style.opacity = Math.random();

    stars.appendChild(star);
}

const button = document.getElementById("giftButton");

button.onclick = () => {

    button.style.transform = "scale(.95)";
    button.innerHTML = "Opening... ❤️";

    setTimeout(() => {
        window.location.href = "gift.html";
    }, 1500);

};