const bootScreen = document.getElementById("boot-screen");
const app = document.getElementById("app");
const typing = document.getElementById("typing");
const terminal = document.getElementById("terminal");
const fileTab = document.getElementById("file-tab");
const workspace = document.getElementById("workspace");
const hearts = document.getElementById("hearts");
const finalScreen = document.getElementById("finalScreen");
const bgMusic = document.getElementById("bgMusic");

const code = [
'// LucyOS v2.1',
'',
'const lucy = {',
'    name: "Lucy",',
'    nickname: "TooBaby 💕",',
'    smile: Infinity,',
'    dimples: Infinity,',
'    beauty: "Undeniably beautiful in every way ✨",',
'    stubbornness: "Cute 😌"',
'};',
'',
'System Status: ❤️ Online',
'',
'Favorite Person: Lucy 💕',
'',
'Mission: Make Lucy Smile 🥹',
'',
'Birthday Mode: Activated ✨',
'',
'Searching for the most beautiful girl...',
'',
'✓ Match Found',
'',
'"TooBaby" 💗'
];

const loveLetter = [

"Dear TooBaby 🥹💕",

"",

"Happy Birthday, My Princess.",

"",

"You're more than words can describe.",

"",

"I want you to know that you're cherished over here.",

"",

"Over here, you're a Queen.",

"",

"You're a Princess.",

"",

"You're my Muse. 🥹💕",

"",

"A lot has happened lately...",

"",

"But they don't define you.",

"",

"Don't let anybody dull your shine.",

"",

"You're undeniably beautiful in every way. ✨",

"",

"You're the best anyone could ever ask for.",

"",

"I hope to keep celebrating many more birthdays with you,",

"My Princess. 💗",

"",

"May your smile never fade.",

"",

"May your dimples continue to light up every room.",

"",

"May your heart always remain as beautiful",

"as the one I fell in love with.",

"",

"I'll always be your biggest fan.",

"",

"I love you. 💗",

"",

"Forever and always...",

"",

"— Your Baby ❤️"

];
const terminalLines = [
'Booting LucyOS v2.1...',
'',
'Loading Birthday Engine...',
'',
'Searching 7,900,000,000 Humans...',
'',
'Comparing smiles... 😊',
'',
'Comparing dimples... 🥹',
'',
'Comparing hearts... ❤️',
'',
'Checking stubbornness level...',
'',
'100% Cute.',
'',
'Searching for TooBaby...',
'',
'❤️ MATCH FOUND',
'',
'Lucy (My Omalicha 💕)',
'',
'Beauty Status:',
'Undeniably beautiful in every way ✨',
'',
'Launching Birthday Protocol...',
'',
'Ready.'
];


function sleep(ms){
    return new Promise(resolve => setTimeout(resolve, ms));
}

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.textContent = ["💕","❤️","💖","💗","✨"][Math.floor(Math.random()*5)];

    heart.style.left = Math.random()*100 + "%";

    heart.style.animationDuration = (4 + Math.random()*3) + "s";

    heart.style.fontSize = (16 + Math.random()*18) + "px";

    hearts.appendChild(heart);

    setTimeout(()=>heart.remove(),7000);

}

async function typeCode(){

    typing.textContent = "";

    for(const currentLine of code){

        for(const letter of currentLine){

            typing.textContent += letter;

            await sleep(40);

        }

typing.textContent += "\n";

const container = document.querySelector(".typing-container");
container.scrollTop = container.scrollHeight;

await sleep(250);

    }

}
async function typeTerminal(){

    terminal.textContent = "";

    for(const line of terminalLines){

        terminal.textContent += line + "\n";

        terminal.scrollTop = terminal.scrollHeight;

        await sleep(700);

    }

    await sleep(2500);

    const extraLines = [

        "",

        "Analyzing happiness...",

        "",

        "Loading birthday message...",

        "",

        "ERROR",

        "",

        "Not enough words to describe Lucy...",

        "",

        "Searching every language...",

        "",

        "JavaScript ❌",

        "Python ❌",

        "English ❌",

        "Love ❤️ ✓",

        "",

"Opening loveLetter.js...",
"",
"[████████████████████] 100%",
"",
"Opening file...",
"",
"✓ Success",
"",
"Loading..."

    ];

    for(const line of extraLines){

        terminal.textContent += line + "\n";

        terminal.scrollTop = terminal.scrollHeight;

        await sleep(900);

    } 
await sleep(2000);

fileTab.textContent = "❤️ From Your Baby";
fileTab.style.color = "#ff79c6";
fileTab.style.textShadow = "0 0 12px #ff79c6";
} 
async function typeLoveLetter(){

    typing.textContent = "";
    
    document.getElementById("cursor").style.display = "none";
    
    typing.style.opacity = "0";

await sleep(500);

typing.style.transition = "opacity 1s";

typing.style.opacity = "1";

typing.style.color = "#ffd6ec";
typing.style.fontSize = "19px";
typing.style.lineHeight = "2.2";
typing.style.fontWeight = "500";

    for(const line of loveLetter){

        for(const letter of line){

            typing.textContent += letter;

            await sleep(45);

        }

typing.textContent += "\n";

const container = document.querySelector(".typing-container");
container.scrollTop = container.scrollHeight;

await sleep(700);

    }
await sleep(1500);

terminal.textContent += "\n";
terminal.textContent += "----------------------------------\n";
terminal.textContent += "Process completed successfully. ✓\n";
terminal.textContent += "\n";
terminal.textContent += "Mission: Make Lucy Smile 🥹💕\n";
terminal.textContent += "Result: SUCCESS ❤️\n";
terminal.textContent += "\n";
terminal.textContent += "Happy Birthday, TooBaby. 🎉\n";
terminal.textContent += "Forever Your Biggest Fan. ❤️\n";

terminal.scrollTop = terminal.scrollHeight;
await sleep(5000);

app.style.opacity = "0";

await sleep(2000);

app.classList.add("hidden");

finalScreen.classList.remove("hidden");

setTimeout(()=>{
    finalScreen.style.opacity="1";
},100);
}

document.body.addEventListener("click", async function () {
  bgMusic.volume = 0.5; // 70% volume
bgMusic.play().catch(err => console.log(err));

    bootScreen.style.opacity = "0";

    await sleep(900);

    bootScreen.style.display = "none";

    app.classList.remove("hidden");

    setInterval(createHeart, 700);

    await typeCode();

    await sleep(2000);

    typing.style.transition = "0.8s ease";

    await typeTerminal();

    await sleep(1500);

    await typeLoveLetter();

}, { once: true });