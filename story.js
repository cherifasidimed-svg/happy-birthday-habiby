const sections = document.querySelectorAll(".memory");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.35
});

sections.forEach(section => {
    observer.observe(section);
});

document.getElementById("storyNext").onclick = () => {
    window.location.href = "letter.html";
};