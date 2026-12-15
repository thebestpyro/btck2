//lay user ng dung
let currentUsername = JSON.parse(localStorage.getItem("currentUser")) || "Guest";
console.log(currentUsername);

document.getElementById(`navUser`).textContent = `Hello, ${currentUsername}!`;


document.getElementById(`btn1`).onclick = function(){
    localStorage.setItem("btnOption", JSON.stringify(["true"]));
}

document.getElementById(`btn2`).onclick = function(){
    localStorage.setItem("btnOption", JSON.stringify(["false"]));
}

document.getElementById(`about`).onclick = function(){
    location.href = "#des";
}