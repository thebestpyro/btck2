let isLogin = true;
// isLogin = true => switchpage() se sang sign in
// isLogin = false => switchpage() se sang login
let logStatus = false;
const cs = console;
let usernames = [];
let passwords = [];
let btnOption = [];
const title = document.getElementById("title");
const mainbtn = document.getElementById("mainbtn");
const switchbtn = document.getElementById("switchbtn");
const message = document.getElementById("message");
//!đổi từ sign in sang log in
function switchPage() {
    cs.log(`switched!`)
    if (isLogin) {
        isLogin = false;
        title.textContent = `Sign in`;
        //childNodes : tranh the a , chi lay the p o truoc
        document.getElementById(`switch`).childNodes[0].textContent = `Have an account?    `;
        switchbtn.textContent = `Log in`;
        mainbtn.textContent = `Sign in`
    }
    else {
        isLogin = true;
        title.textContent = `Log in`;
        document.getElementById(`switch`).childNodes[0].textContent = `Don't have an account?    `;
        switchbtn.textContent = `Sign up`;
        mainbtn.textContent = `Log in`
    }
    message.textContent = "";
}

switchbtn.onclick = function () {
    switchPage();
}


//! actually log in
mainbtn.onclick = function () {
    //lay du lieu
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    // check empty
    if (user === "" || pass === "") {
        message.textContent = "All box must be filled!";
        return;
    }
    if (!isLogin) {
        //check nếu ng dùng đó tồn tại hay ch
        if (usernames.includes(user)) {
            message.textContent = "Username already exists!";
            return;
        }
        //thêm vào ds ng dùng
        usernames.push(user);
        passwords.push(pass);

        //thêm vào localstor
        localStorage.setItem("usernames", JSON.stringify(usernames));
        localStorage.setItem("passwords", JSON.stringify(passwords));

        message.textContent = "Account created!";
        switchPage();
        cs.log(`acc created!`);
    }
    else {
        //indexOf() tìm vị trí của phần tử đó trong array
        let index = usernames.indexOf(user);
        //check nếu có ng dùng đó và xem đúng thông tin ko
        if (index !== -1 && passwords[index] === pass) {
            message.textContent = "Login successful!";
            let currentUser = [];
            currentUser.push(user);
            localStorage.setItem("currentUser", JSON.stringify(currentUser));
            location.href = "../homepage/index.html";
        }
        //báo lỗi nếu ko đúng
        else {
            message.textContent = "Wrong username or password!";
        }
    }
}
// load acc da sign in
usernames = JSON.parse(localStorage.getItem("usernames")) || [];
passwords = JSON.parse(localStorage.getItem("passwords")) || [];
btnOption = JSON.parse(localStorage.getItem("btnOption")) || [];
//doi tieu de khi an login/sign out trong homemenu
if(btnOption.length > 0){
    logStatus = btnOption[0] === "true";
    localStorage.removeItem("btnOption");
    console.log(logStatus);
    if(logStatus){
    }
    else{
        switchPage();
    }
}