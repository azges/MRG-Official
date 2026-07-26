const loader = document.getElementById("loader");
const progressBar = document.querySelector(".progress-bar");

let loadedImages = 0;

const heroContent = document.querySelector(".hero-content");

const frameCount = 240;

// ---------- Detect device ----------
const isPhone = window.matchMedia("(max-width: 768px)").matches;

const frameFolder = isPhone
    ? "assets/frames-phone"
    : "assets/frames";

const framePrefix = isPhone
    ? "ezgif-frame-"
    : "frame_";

const framePadding = isPhone ? 3 : 4;

const images = [];

const canvas = document.getElementById("hero");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// ---------- Load all frames ----------

for (let i = 1; i <= frameCount; i++) {

    const img = new Image();

    img.onload = () => {

        loadedImages++;

        progressBar.style.width =
            (loadedImages / frameCount * 100) + "%";

        if (loadedImages === frameCount) {

            drawFrame(0);

            setTimeout(() => {
                loader.classList.add("hide");
            }, 500);

        }

    };

    img.onerror = () => {
        console.error("Failed to load:", img.src);
    };

    img.src =
        `${frameFolder}/${framePrefix}${String(i).padStart(framePadding, "0")}.jpg`;

    images.push(img);

}

// ---------- Draw Frame ----------

function drawFrame(index) {

    const image = images[index];

    if (!image || !image.complete) return;

    const scale = Math.max(
        canvas.width / image.width,
        canvas.height / image.height
    );

    const x =
        (canvas.width - image.width * scale) / 2;

    const y =
        (canvas.height - image.height * scale) / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(
        image,
        x,
        y,
        image.width * scale,
        image.height * scale
    );

}

// ---------- Scroll ----------

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    const heroScroll =
        hero.offsetHeight - window.innerHeight;

    const progress = Math.min(
        Math.max(window.scrollY / heroScroll, 0),
        1
    );

    const frame = Math.floor(progress * (frameCount - 1));

    drawFrame(frame);

    const fadeEnd = 0.55;

    heroContent.style.opacity =
        Math.max(
            0,
            1 - progress / fadeEnd
        );

});

// ---------- Resize ----------

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const hero = document.querySelector(".hero");

    const heroScroll =
        hero.offsetHeight - window.innerHeight;

    const progress = Math.min(
        Math.max(window.scrollY / heroScroll, 0),
        1
    );

    const frame = Math.floor(progress * (frameCount - 1));

    drawFrame(frame);

});