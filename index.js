// makes sure user enters a number less than 100 or reprompts
function notRightSides(input){
    if (input == "" || Number.isNaN(Number(input))){
        return true;
    }
    if (input > 100){
        return true;
    }
    return false;
}

function getRandomRGB(){
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
}

// Add a 16x16 grid of divs
for (i=0; i < 256; i++){
    let container = document.querySelector(".container")
    let box = document.createElement("div");
    box.setAttribute("class","box");
    box.addEventListener("mouseenter",() => {
        box.style.backgroundColor = getRandomRGB();
        box.style.opacity = Number(box.style.opacity) + 0.1;
    })
    container.appendChild(box);
}

let btn = document.querySelector("button")
btn.addEventListener("click",() => {
    let boxPerSide = prompt("How many boxes do you want per side? (Max is 100)");
    console.log(boxPerSide)
    console.log(notRightSides(boxPerSide))
    if(notRightSides(boxPerSide)){
        boxPerSide = prompt("How many boxes do you want per side? (Max is 100)");
    }
    // delete every box in existence
    const container = document.querySelector(".container")
    container.innerHTML = "";

    // create the right number of new boxes and insert in with the right width/height (adjust)
    numBoxes = boxPerSide * boxPerSide;
    sideLenPercent = 1 / boxPerSide;
    console.log(numBoxes)
    console.log(sideLenPercent)
    for (i=0; i < numBoxes; i++) {
        let container = document.querySelector(".container")
        let box = document.createElement("div");
        box.style.width = sideLenPercent*100 + "%"
        box.style.height = sideLenPercent*100 +"%"
        box.style.outline = "2px solid black"
        box.style.opacity = 0.1
        box.addEventListener("mouseenter",() => {
            box.style.backgroundColor = getRandomRGB();
            box.style.opacity = Number(box.style.opacity) + 0.1;
        })
        container.appendChild(box);        
    }
})