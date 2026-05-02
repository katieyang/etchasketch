// Add a 16x16 grid of divs
for (i=0; i < 256; i++){
    let container = document.querySelector(".container")
    let box = document.createElement("div");
    box.setAttribute("class","box");
    box.addEventListener("mouseenter",() => {
        console.log("this happened")
        box.style.backgroundColor = "black";
    })
    container.appendChild(box);
}