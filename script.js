// let h2 = document.querySelector("h2");
// console.dir(h2.innerText);
//  h2.innerText = h2.innerText + " from apna college";

let divs = document.querySelectorAll(".box")

// divs[0].innerText = "Ram Ram"
// divs[1].innerText = "Radha Radha"
// divs[2].innerText = "Kanha Kanha"

let idx = 1;
for(div of divs){
    div.innerText = `new Unique Value ${idx}`
    idx++;
}