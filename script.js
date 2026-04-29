// WHATSAPP FORM
document.getElementById("leadForm").addEventListener("submit", function(e){
e.preventDefault();

let name = this[0].value;
let phone = this[1].value;
let msg = this[2].value;

let url = `https://wa.me/919629455664?text=Name:${name}%0APhone:${phone}%0AMessage:${msg}`;
window.open(url, "_blank");
});

// VIDEO MODAL
function openModal(src){
let modal = document.getElementById("modal");
let video = document.getElementById("modalVideo");
modal.style.display="flex";
video.src = src;
}

function closeModal(){
let modal = document.getElementById("modal");
let video = document.getElementById("modalVideo");
modal.style.display="none";
video.pause();
}