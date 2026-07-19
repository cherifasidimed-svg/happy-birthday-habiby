const music = document.getElementById("bgMusic");

if (music) {
    music.currentTime = 0;

    music.play().catch(() => {});
}