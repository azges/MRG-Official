const loader = document.getElementById("loader");
const progressBar = document.querySelector(".progress-bar");

let loadedImages = 0;



const heroContent = document.querySelector(".hero-content");


const frameCount = 240;

const images = [];

const canvas = document.getElementById("hero");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// ---------- Load all frames ----------

// ---------- Load all frames ----------

for(let i = 1; i <= frameCount; i++){

    const img = new Image();

    img.onload = () => {

        loadedImages++;

        progressBar.style.width =
            (loadedImages / frameCount * 100) + "%";

        if(loadedImages === frameCount){

            drawFrame(0);

            setTimeout(() => {

                loader.classList.add("hide");

            }, 500);

        }

    };

    img.src =
        `assets/frames/frame_${String(i).padStart(4,"0")}.jpg`;

    images.push(img);

}

// ---------- Draw Frame ----------

function drawFrame(index){

    const image = images[index];

    if(!image.complete) return;

    const scale = Math.max(
        canvas.width / image.width,
        canvas.height / image.height
    );

    const x =
        (canvas.width - image.width * scale) / 2;

    const y =
        (canvas.height - image.height * scale) / 2;

    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.drawImage(
        image,
        x,
        y,
        image.width * scale,
        image.height * scale
    );

}



// ---------- Scroll ----------

// window.addEventListener("scroll",()=>{

//     const maxScroll =
//         document.body.scrollHeight - window.innerHeight;

//     const scrollFraction =
//         window.scrollY / maxScroll;

//     const frame =
//         Math.min(
//             frameCount-1,
//             Math.floor(scrollFraction * frameCount)
//         );

//     drawFrame(frame);
//     const fadeEnd = 0.55;

// const opacity =
//     Math.max(
//         0,
//         1 - scrollFraction / fadeEnd
//     );

// heroContent.style.opacity = opacity;

// });


window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    const heroScroll =
        hero.offsetHeight - window.innerHeight;

    const scrollY = window.scrollY;

    // Clamp scroll only inside the hero section
    const progress = Math.min(
        Math.max(scrollY / heroScroll, 0),
        1
    );

    const frame = Math.floor(progress * (frameCount - 1));

    drawFrame(frame);

    // Fade hero text
    const fadeEnd = 0.55;

    const opacity =
        Math.max(
            0,
            1 - progress / fadeEnd
        );

    heroContent.style.opacity = opacity;

});


// ---------- Resize ----------

window.addEventListener("resize",()=>{

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const maxScroll =
        document.body.scrollHeight - window.innerHeight;

    const scrollFraction =
        window.scrollY / maxScroll;

    const frame =
        Math.min(
            frameCount-1,
            Math.floor(scrollFraction * frameCount)
        );

    drawFrame(frame);

});