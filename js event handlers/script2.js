// Event bubbling example

document.querySelector("em").addEventListener(
    "click", () => {console.log("Emphasized text clicked!");}
);

document.querySelector("body").addEventListener(
    "click", () => {console.log("Body text clicked!");}
);