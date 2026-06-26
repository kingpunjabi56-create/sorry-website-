/* ==========================================
   FOR SAANU 🌸
   Premium Animated Apology Website
========================================== */

// ---------- Elements ----------

const landing = document.getElementById("landing");
const message = document.getElementById("messageSection");
const last = document.getElementById("last");
const finalHeart = document.getElementById("finalHeart");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("next");
const flowerBtn = document.getElementById("flowerBtn");

const typing = document.getElementById("typing");

const flowers = document.getElementById("flowers");
const hearts = document.getElementById("hearts");
const sparkles = document.getElementById("sparkles");

// ---------- Falling Flowers ----------

function createFlower(){

    const flower=document.createElement("div");

    flower.className="flower";

    const emojis=[
"🌸",
"🌺",
"🌷",
"🌹",
"🌼",
"💮",
"🪷",
"🌻",
"✨"
]

    flower.innerHTML=emojis[
        Math.floor(Math.random()*emojis.length)
    ];

    flower.style.left=Math.random()*100+"vw";

    flower.style.animationDuration=
    6+Math.random()*6+"s";

    flower.style.fontSize=
    16+Math.random()*22+"px";

    flowers.appendChild(flower);

    setTimeout(()=>{

        flower.remove();

    },12000);

}

setInterval(createFlower,250);

// ---------- Hearts ----------

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heartFloat";

    heart.innerHTML="🤍";

    heart.style.left=Math.random()*100+"vw";

    heart.style.animationDuration=
    6+Math.random()*4+"s";

    heart.style.fontSize=
    14+Math.random()*14+"px";

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

}

setInterval(createHeart,900);

// ---------- Sparkles ----------

function sparkle(){

    const s=document.createElement("div");

    s.className="sparkle";

    s.style.left=Math.random()*100+"vw";

    s.style.top=Math.random()*100+"vh";

    sparkles.appendChild(s);

    setTimeout(()=>{

        s.remove();

    },2000);

}

setInterval(sparkle,120);

// ---------- Message ----------

const text = `Dear Saanu 🌸

I don't know if you're still upset,
and honestly, I understand why.

I kept thinking about everything,
and I felt that simply saying
"I'm sorry" wasn't enough.

That's why I made this little page—
not because it's magical,
but because I wanted to show
that you were worth my time,
my effort, and my thoughts.

If I hurt you in any way,
I'm genuinely sorry.

I don't expect everything
to become okay instantly.

I only hope that whenever
you feel ready,
we can talk again.

Until then...

I hope today gives you
at least one reason to smile. 🌼`;

// ---------- Typewriter ----------

function typeWriter(){

    typing.innerHTML="";

    let i=0;

    function write(){

        if(i<text.length){

            typing.innerHTML+=text.charAt(i);

            i++;

            setTimeout(write,35);

        }

    }

    write();

}

// ---------- First Button ----------

startBtn.onclick=()=>{

    landing.style.display="none";

    message.style.display="flex";

    typeWriter();

};

// ---------- Continue ----------

nextBtn.onclick=()=>{

    message.style.display="none";

    last.style.display="flex";

};

// ---------- Final Surprise ----------

flowerBtn.onclick=()=>{

    last.style.display="none";

    finalHeart.style.display="flex";

    burstFlowers();

};

// ---------- Flower Burst ----------

function burstFlowers(){

    for(let i=0;i<80;i++){

        setTimeout(()=>{

            const f=document.createElement("div");

            f.innerHTML="🌸";

            f.style.position="fixed";

            f.style.left="50%";

            f.style.top="50%";

            f.style.fontSize=
            18+Math.random()*20+"px";

            f.style.pointerEvents="none";

            f.style.transition="2.5s";

            document.body.appendChild(f);

            setTimeout(()=>{

                const x=(Math.random()-0.5)*900;

                const y=(Math.random()-0.5)*900;

                f.style.transform=
                `translate(${x}px,${y}px)
                rotate(${Math.random()*720}deg)`;

                f.style.opacity="0";

            },30);

            setTimeout(()=>{

                f.remove();

            },2600);

        },i*25);

    }

}

// ---------- Background Animation ----------

document.body.addEventListener("mousemove",(e)=>{

    document.querySelector(".bg").style.backgroundPosition=
    `${e.clientX/40}px ${e.clientY/40}px`;

});

// ---------- Gentle Glow ----------

setInterval(()=>{

    document.body.style.filter="brightness(1.02)";

    setTimeout(()=>{

        document.body.style.filter="brightness(1)";

    },800);

},5000);

// ---------- Welcome ----------

console.log("🌸 Website Loaded Successfully 🌸");

function createTrailHeart(x, y) {

    const heart = document.createElement("div");

    heart.innerHTML = "🤍";

    heart.style.position = "fixed";
    heart.style.left = x + "px";
    heart.style.top = y + "px";
    heart.style.fontSize = "16px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "9999";
    heart.style.transition = "all 1s ease";
    heart.style.opacity = "0.9";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.style.transform = "translateY(-40px) scale(1.5)";
        heart.style.opacity = "0";
    }, 10);

    setTimeout(() => {
        heart.remove();
    }, 1000);
}

// Desktop
document.addEventListener("mousemove", (e) => {
    createTrailHeart(e.clientX, e.clientY);
});

// Mobile
document.addEventListener("touchmove", (e) => {
    const touch = e.touches[0];
    createTrailHeart(touch.clientX, touch.clientY);
});