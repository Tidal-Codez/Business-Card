const btn = document.querySelector(".btn");
const body = document.querySelector(".body");

let count = 0;

btn.addEventListener("click", () => {
    console.log("button clicked!")
    count++;
    if (count%2==0) {
        body.classList.remove("dark");
    }else{
        body.classList.add("dark");
    }
})