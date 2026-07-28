const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const page = document.getElementById("page");


let noCount = 0;


// حركة زر NO في الهاتف والكمبيوتر
function moveNo(){

    noCount++;


    const messages = [
        "🥺 Are you sure?",
        "😢 Really?",
        "💔 Think again...",
        "❤️ Please don't..."
    ];


    if(noCount <= messages.length){

        noBtn.innerHTML = messages[noCount-1];

    }


    // تصغير NO
    let size = 170 - (noCount * 15);

    if(size > 70){
        noBtn.style.width = size + "px";
    }



    // تكبير YES

    yesBtn.style.transform = 
    `scale(${1 + noCount * 0.08})`;



    // تحريك الزر

    let x = Math.random() * 
    (window.innerWidth - noBtn.offsetWidth);

    let y = Math.random() * 
    (window.innerHeight - noBtn.offsetHeight);


    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";



    // بعد عدة محاولات يتحول ليس

    if(noCount >= 5){

        noBtn.innerHTML = "💖 YES";
        noBtn.style.background = "#ff3366";
        noBtn.style.color = "white";

        noBtn.onclick = lovePage;

    }

}



// يعمل في الهاتف

noBtn.addEventListener("touchstart",function(e){

    e.preventDefault();

    moveNo();

});


// يعمل في الكمبيوتر

noBtn.addEventListener("mouseover",moveNo);




// صفحة الحب

yesBtn.addEventListener("click",lovePage);


function lovePage(){


    document.body.innerHTML = `

    <div class="love-page">

        <div class="big-heart">
        ❤️
        </div>

        <h1>
        I Knew It! 🥰
        </h1>

        <h2>
        I Love You Too ❤️
        </h2>

        <p>
        You make my world brighter 🌹
        </p>

        <button onclick="letter()">
        💌 Open My Letter
        </button>

    </div>


    `;


    createHearts();

}




// الرسالة

function letter(){

    document.body.innerHTML = `

    <div class="love-page">

    <div class="card">

    <h1>💌 My Love</h1>

    <p>
    Thank you for coming into my life ❤️
    <br><br>
    Every moment with you is special.
    <br><br>
    I hope we stay together forever 🌹
    <br><br>
    I Love You So Much ❤️
    </p>


    <h2>
    Forever Yours ❤️
    </h2>


    </div>

    </div>

    `;

}




// قلوب متساقطة

function createHearts(){

    setInterval(()=>{

        let heart = document.createElement("div");

        heart.innerHTML="❤️";

        heart.style.position="fixed";
        heart.style.left=Math.random()*100+"vw";
        heart.style.top="-20px";
        heart.style.fontSize=
        Math.random()*30+20+"px";

        heart.style.animation=
        "fall 4s linear";


        document.body.appendChild(heart);


        setTimeout(()=>{

            heart.remove();

        },4000);


    },300);

}
