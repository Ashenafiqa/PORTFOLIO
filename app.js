
const text = ["Junior Software Engineer",
              "Frontend Developer",
              "MERN Stack Developer",
              "Problem Solver"];

let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect(){
    const typing = document.getElementById("typing");
    currentText = text[index];

    if(!isDeleting){
        typing.innerHTML = currentText.substring(0,charIndex++);
        if(charIndex > currentText.length){
            isDeleting = true;
            setTimeout(typeEffect,1000);
            return;
        }
    } else {
        typing.innerHTML = currentText.substring(0,charIndex--);
        if(charIndex < 0){
            isDeleting = false;
            index = (index + 1) % text.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}
// Mobile menu toggle
const toggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

toggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

typeEffect();