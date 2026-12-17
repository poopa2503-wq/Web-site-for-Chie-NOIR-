
/* =========================
   1. เลือก HTML Elements
========================= */

const pages = document.querySelectorAll(".page");

const gift = document.getElementById("gift");
const openGift = document.getElementById("openGift");

const navigation = document.getElementById("navigation");

const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

const pageCounter = document.getElementById("pageCounter");

const typingText = document.getElementById("typingText");


/* =========================
   2. ตั้งค่าหน้าเว็บไซต์
========================= */

let currentPage = 0;

const totalPages = pages.length;

let giftOpened = false;


/* =========================
   3. ข้อความพิมพ์ทีละตัว
========================= */

const message = `วันที่ 20 พฤศภาคม ค.ศ.2026 
เป็นวันที่ผมนอยกับชีวิตมากๆ สอบก็ไม่ได้ ทำให้ผมท้อๆมาก
จนต้องแอบคิดด้อยค่าตัวเอง และเครียดมาก
ผมในตอนนั้นยังไม่กล้าทำอะไร
จนผมเปิดยูทูปและเจอ
พี่ชิเอะ กำลังไลฟ์อยู่พอดี
ตอนผมเข้าไปดูฟังพี่พูด ร้องเพลง ขำๆบ้างแบบมีความสุข
ถึงคนดูในตอนนั้นจะน้อย
แต่ผมก็เข้าใจว่าอย่างน้อยผม"ก็อยากเห็นคนดีๆแบบพี่ที่ร้องเพลงเพราะแบบนี้ไปนานๆ อยากให้ช่องนี้มีคนดูเยอะๆจังเลย"
ผมเริ่มติดตามพี่มาตั้งแต่ไลฟ์นั้นจบเลย
ถึงพี่จะพูดเรื่องแฟนเก่าผมบ้างแต่ผมก็ไม่ได้เศร้าเหมือนตอนแรกแล้วนะ

ขอบคุณนะครับคุณแม่หมอชิเอะ
`;

let typingTimer;


/* =========================
   4. ระบบพิมพ์ข้อความ
========================= */

function typeMessage() {

    clearInterval(typingTimer);

    typingText.textContent = "";

    let index = 0;

    typingTimer = setInterval(() => {

        typingText.textContent += message[index];

        index++;

        if (index >= message.length) {
            clearInterval(typingTimer);
        }

    }, 55);
}


/* =========================
   5. เปลี่ยนหน้า
========================= */

function showPage(pageNumber) {

    if (pageNumber < 0 || pageNumber >= totalPages) {
        return;
    }

    currentPage = pageNumber;

    pages.forEach((page, index) => {

        page.classList.toggle(
            "active",
            index === currentPage
        );

    });

    pageCounter.textContent =
        `${currentPage + 1} / ${totalPages}`;

    prevButton.style.visibility =
        currentPage === 1 ? "hidden" : "visible";

    nextButton.textContent =
        currentPage === totalPages - 1
            ? "กลับไปจัดเริ่มต้นมั้ย?↺"
            : "อยากไปต่อมุ้ยครับ→";

    navigation.classList.toggle(
        "show",
        currentPage !== 0
    );

    // เริ่มพิมพ์ข้อความเมื่อเข้าหน้าจดหมาย
    if (currentPage === 2) {
        typeMessage();
    } else {
        clearInterval(typingTimer);
    }

}


/* =========================
   6. เปิดกล่องของขวัญ
========================= */

openGift.addEventListener("click", () => {

    if (giftOpened) return;

    giftOpened = true;

    gift.classList.add("open");

    openGift.textContent = "กำลังมุ่งหน้าเข้าไปใน เนบิลล่าของกลุ่มแมว";

    createConfetti();

    setTimeout(() => {

        showPage(1);

    }, 1200);

});


/* =========================
   7. ปุ่มย้อนกลับ
========================= */

prevButton.addEventListener("click", () => {

    if (currentPage === 1) {
        showPage(0);
        return;
    }

    showPage(currentPage - 1);

});


/* =========================
   8. ปุ่มหน้าถัดไป
========================= */

nextButton.addEventListener("click", () => {

    if (currentPage === totalPages - 1) {

        giftOpened = false;

        gift.classList.remove("open");

        openGift.textContent = "เปิดของขวัญ ♡";

        showPage(0);

        return;
    }

    showPage(currentPage + 1);

});


/* =========================
   9. สร้างดาวบนท้องฟ้า
========================= */

function createStars() {

    const stars = document.getElementById("stars");

    const symbols = ["✦", "✧", "⋆", "·", "✩"];

    for (let i = 0; i < 65; i++) {

        const star = document.createElement("span");

        star.className = "star";

        star.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        star.style.left = Math.random() * 100 + "%";

        star.style.top = Math.random() * 100 + "%";

        star.style.fontSize =
            (Math.random() * 15 + 7) + "px";

        star.style.animationDelay =
            Math.random() * 4 + "s";

        star.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        stars.appendChild(star);

    }

}


/* =========================
   10. เอฟเฟกต์ประกายของขวัญ
========================= */

function createConfetti() {

    const symbols = ["✦", "♡", "✧", "⋆"];

    for (let i = 0; i < 25; i++) {

        const particle = document.createElement("span");

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.position = "fixed";

        particle.style.left = "50%";
        particle.style.top = "50%";

        particle.style.color = "#ffe6b8";

        particle.style.fontSize = "20px";

        particle.style.pointerEvents = "none";

        particle.style.zIndex = "10";

        document.body.appendChild(particle);

        const angle = Math.random() * Math.PI * 2;

        const distance = Math.random() * 180 + 50;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        particle.animate([

            {
                transform: "translate(0, 0) scale(0)",
                opacity: 1
            },

            {
                transform: `translate(${x}px, ${y}px) scale(1.5)`,
                opacity: 0
            }

        ], {

            duration: 1200,
            easing: "ease-out"

        });

        setTimeout(() => {
            particle.remove();
        }, 1300);

    }

}


/* =========================
   11. เริ่มต้นเว็บไซต์
========================= */

createStars();

showPage(0);
