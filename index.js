// Add a 16x16 grid of divs
for (i=0; i < 256; i++){
    let container = document.querySelector(".container")
    let box = document.createElement("div");
    box.setAttribute("class","box");
    container.appendChild(box)
}