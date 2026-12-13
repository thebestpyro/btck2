let isLogin = true;
const cs = console;
const title = document.getElementById("title");
const mainbtn = document.getElementById("mainbtn");
const switchbtn = document.getElementById("switchbtn");
const message = document.getElementById("message");



function switchPage() {
    cs.log(`switched!`)
    if (isLogin) {
        isLogin = false;
        title.textContent = `Sign in`;
        //childNodes : tranh the a , chi lay the p o truoc
        document.getElementById(`switch`).childNodes[0].textContent = `Have an account?    `;
        switchbtn.textContent = `Log in`;
    }
    else {
        isLogin = true;
        title.textContent = `Log in`;
        document.getElementById(`switch`).childNodes[0].textContent = `Don't have an account?    `;
        switchbtn.textContent = `Sign up`;
    }
}


switchbtn.onclick = function () {
    switchPage();
}