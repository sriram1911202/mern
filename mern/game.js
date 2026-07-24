const player = document.querySelector(".child");
const arrow = document.querySelector(".arrow");

let playery = 180;
let arrowx = 730;
let arrowy = 180;
let random;

const game = setInterval(() => {

    arrowx -= 25;

    if (arrowx < 0) {
        arrowx = 730;
        random = Math.floor(Math.random() * 300) + 25;
        arrowy = random;
    }

    arrow.style.left = arrowx + "px";
    arrow.style.top = arrowy + "px";

    const a = arrow.getBoundingClientRect();
    const p = player.getBoundingClientRect();

    console.log(a);
    console.log(p);

    if (
        p.left < a.right &&
        p.right > a.left &&
        p.top < a.bottom &&
        p.bottom > a.top
    ) {
        clearInterval(game);     
        alert("Game Over");
    }

}, 50);

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowUp") {
        playery -= 25;
        if (playery < 0) playery = 0;
    }

    if (e.key === "ArrowDown") {
        playery += 25;
        if (playery > 360) playery = 360;
    }

    player.style.top = playery + "px";
});