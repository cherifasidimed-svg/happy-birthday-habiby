const text = `Happy Birthday, Habiby. ❤️

I don't even know where to start...

Thank you for every smile you gave me.

Thank you for every call.

Thank you for every memory we created together.

You made ordinary days feel special, and you became one of the best parts of my life.

I hope this birthday brings you as much happiness as you bring to me.

I can't promise that life will always be easy, but I promise that my love, my support, and my prayers will always be with you.

Forever isn't enough with you. ❤️`;

const letter = document.getElementById("letter");
const button = document.getElementById("nextBtn");

let i = 0;

function typeLetter() {

    if (i < text.length) {

        letter.innerHTML += text.charAt(i).replace(/\n/g, "<br>");

        i++;

        setTimeout(typeLetter, 40);

    } else {

        button.style.opacity = "1";
        button.style.pointerEvents = "auto";
        button.style.display = "inline-block";

    }

}

typeLetter();

button.onclick = () => {

    window.location.href = "end.html";

};