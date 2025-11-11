let wordlist = document.querySelector('#word-list'); // object representing the word list
let sentence = document.querySelector('#sentence'); // object representing the sentence area
let box = document.querySelector('#box'); // object representing the box tailing the mouse pointer
// Variables to hold the current position of the box
let currentX = 0; 
let currentY = 0;

wordlist.addEventListener(
    'click', (event) => {
        let word = event.target.textContent;
        sentence.textContent += word + ' ';
    }
);

document.querySelector("html").addEventListener(
    "mousemove", (event) => {
        console.log(`mousemove x : ${event.clientX} y : ${event.clientY}`);
        box.style.left = event.clientX*2 + "px";
        box.style.top = (event.clientY+50) + "px";
    }
);

document.querySelector("html").addEventListener(
    "keydown", (event) => {
        if (event.repeat) {
            return;
        }
        
        console.log(`keydown : ${event.key}`);
        
        // make the box move with particular key presses
        if (event.key === "w") {
            currentY -= 5;
        } else if (event.key === "a") {
            currentX -= 5;
        } else if (event.key === "s") {
            currentY += 5;
        } else if (event.key === "d") {
            currentX += 5;
        }

        box.style.left = currentX + "px";
        box.style.top = currentY + "px";
    }
);