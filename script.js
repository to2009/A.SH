const startBtn = document.getElementById("startBtn");
const book = document.getElementById("book");

startBtn.addEventListener("click", () => {

    book.classList.remove("hidden");

    book.scrollIntoView({
        behavior: "smooth"
    });

});

const images = document.querySelectorAll(".storyImage");

const viewer = document.getElementById("viewer");
const fullImage = document.getElementById("fullImage");
const close = document.getElementById("close");

images.forEach(img => {

    img.addEventListener("click", () => {

        viewer.style.display = "flex";

        fullImage.src = img.src;

    });

});

close.addEventListener("click", () => {

    viewer.style.display = "none";

});

viewer.addEventListener("click", (e) => {

    if (e.target === viewer) {

        viewer.style.display = "none";

    }

});

window.addEventListener("scroll", () => {

    const y = window.scrollY;

    document.body.style.backgroundPositionY = -(y * 0.25) + "px";

});
const timer = document.getElementById("timer");
const countdownPage = document.getElementById("countdownPage");

const target = new Date("July 24, 2026 00:00:00").getTime();

setInterval(() => {

    const now = new Date().getTime();

    const diff = target - now;

    const days = Math.floor(diff / (1000*60*60*24));

    const hours = Math.floor((diff%(1000*60*60*24))/(1000*60*60));

    const minutes = Math.floor((diff%(1000*60*60))/(1000*60));

    const seconds = Math.floor((diff%(1000*60))/1000);

    timer.innerHTML =
    days+" يوم "
    +hours+" ساعة "
    +minutes+" دقيقة "
    +seconds+" ثانية";

    if(diff<=0){

        countdownPage.innerHTML=`

        <div class="glass">

        <h1 style="font-size:70px;">
        🎉 كل عام وأنت بخير 🎉
        </h1>

        <p style="font-size:30px;">
        أتمنى أن تكون أيامك كلها سعادة ونجاحًا ❤️
        </p>

        </div>

        `;

        setTimeout(()=>{

            countdownPage.style.display="none";

        },6000);

    }

},1000);