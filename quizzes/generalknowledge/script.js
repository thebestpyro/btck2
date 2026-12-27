const API_KEY = "rc_live_0db4658abb1140dda54756c86a68c1b1";

const countries = [
    "Vietnam",
    "Japan",
    "South Korea",
    "China",
    "Thailand",
    "France",
    "Germany",
    "Italy",
    "United States",
    "Canada",
    "Brazil",
    "Argentina",
    "Australia",
    "New Zealand",
    "India",
    "Indonesia",
    "Malaysia",
    "Singapore",
    "Egypt",
    "South Africa"
];

let randNum = 0;
let questionNumber = 1;
let questionType = 0; //! 0 = doan ten, 1 = Doan ten viet tat, 2 = doan qua tieu de
//!flag index
let rNum1, rNum2, rNum3, rNum4;
//!actual rng num
let rng1, rng2, rng3, rng4;
let answered = false;
function randomTenQG(){
    do {
    randNum = Math.floor(Math.random() * countries.length);
    rNum1 = randNum;
    randNum = Math.floor(Math.random() * countries.length);
    rNum2 = randNum;
    randNum = Math.floor(Math.random() * countries.length);
    rNum3 = randNum;
    randNum = Math.floor(Math.random() * countries.length);
    rNum4 = randNum;
} while (rNum1 === rNum2 ||rNum1 === rNum3 ||rNum1 === rNum4 ||rNum2 === rNum3 ||rNum2 === rNum4 ||rNum3 === rNum4)

console.log(`${countries[rNum1]} , ${countries[rNum2]} , ${countries[rNum3]} , ${countries[rNum4]}`);
}
//!cau 1:  doan co quoc gia
randomTenQG();
//!goi Api QG
async function getCountry(countryName) {
    try {
        const response = await fetch(
            `https://api.restcountries.com/countries/v5/names.common/${encodeURIComponent(countryName)}`,
            {
                headers: {
                    Authorization: `Bearer ${API_KEY}`
                }
            }
        );

        if (!response.ok) {
            throw new Error("Country not found!");
        }

        const payload = await response.json();

        const country = payload.data.objects[0];

        console.log(country);
        questionType = Math.floor(Math.random() *3);
        if(questionType === 0){
            document.getElementById("flag1").src = country.flag.url_svg;
            document.getElementById(`questionText`).textContent = `What country is this?`;
        }
        else if(questionType === 1){
            let code = country.codes.fifa;
            document.getElementById("flag1").src = "https://m.media-amazon.com/images/I/61wx8ua+QfL._AC_UF894,1000_QL80_.jpg";
            document.getElementById(`questionText`).textContent = `Which country has the code ${code}?`;
        }
        else if(questionType === 2){
            document.getElementById("flag1").src = "https://upload.wikimedia.org/wikipedia/commons/2/2c/Flag_map_of_the_World.svg?utm_source=vi.wikipedia.org&utm_campaign=index&utm_content=original";
            let description = country.descriptions.short;
            description = description.slice(description.indexOf(" ") + 1);
            if(rNum1 === 2 || rNum1 === 8 || rNum1 === 13 || rNum1 === 19){
                description = description.slice(description.indexOf(" ") + 1);
            }
            document.getElementById(`questionText`).textContent = ` Which country ${description}?`;
        }
    }
    catch (error) {
        console.log(error.message);
    }
    
}
getCountry(`${countries[rNum1]}`);
function doiCauHoiQG(){
    document.getElementById(`questionNo`).textContent = `Question ${questionNumber}`;
    questionNumber++;
    do {
    randNum = Math.floor(Math.random() * 4);
    rng1 = randNum;
    randNum = Math.floor(Math.random() * 4);
    rng2 = randNum;
    randNum = Math.floor(Math.random() * 4);
    rng3 = randNum;
    randNum = Math.floor(Math.random() * 4);
    rng4 = randNum;
} while (rng1 === rng2 || rng1 === rng3 ||rng1 === rng4 ||rng2 === rng3 ||rng2 === rng4 ||rng3 === rng4);
//!random ans
let correctAns;
for(let i = 0; i < 4; i++){
    let rng = 0;
    if(i === 0 ) rng = rNum1;
    else if (i === 1) rng = rNum2;
    else if (i === 2) rng = rNum3;
    else if (i === 3) rng = rNum4;
    if(i === rng1){
        document.getElementById(`answer1`).textContent = `${countries[rng]}`;
    }
    else if(i === rng2){
        document.getElementById(`answer2`).textContent = `${countries[rng]}`;
    }
    else if(i === rng3){
        document.getElementById(`answer3`).textContent = `${countries[rng]}`;
    }
    else if(i === rng4) {
        document.getElementById(`answer4`).textContent = `${countries[rng]}`;
    }
}
//!check answer
correctAns = countries[rNum1];
answered = false;

for (let n = 1; n <= 4; n++) {
    const btn = document.getElementById(`answer${n}`);
    btn.onclick = function () {
        //neu trl roi thi return
        if (answered) return;
        answered = true;

        if (btn.textContent === correctAns) {
            //dap an dung thi to xanh
            btn.classList.add("correct");
        } else {
            //dap an sai to do
            btn.classList.add("wrong");
            //show which one was right
            for (let m = 1; m <= 4; m++) {
                const other = document.getElementById(`answer${m}`);
                if (other.textContent === correctAns) other.classList.add("correct");
            }
        }
    };
}
}
doiCauHoiQG();
document.getElementById(`nextBtn`).onclick = nextQuestion;
function nextQuestion() {
    if (!answered) {
        console.log("Pick an answer first!");
        return;
    }
    for (let n = 1; n <= 4; n++) document.getElementById(`answer${n}`).classList.remove("correct", "wrong");
    randomTenQG();
    getCountry(`${countries[rNum1]}`);
    doiCauHoiQG();
}