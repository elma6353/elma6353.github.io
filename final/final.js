const display = document.getElementById("display");
const result = document.getElementById("result");

let typedText = "";

const validNumbers = {
    zero: "0",
    one: "1",
    two: "2",
    three: "3",
    four: "4",
    five: "5",
    six: "6",
    seven: "7",
    eight: "8",
    nine: "9"
};

// Key Board
document.querySelectorAll(".key").forEach(button => {

    button.addEventListener("click", () => {

        typedText += button.textContent.toLowerCase();

        display.textContent = typedText;

    });
});

// Space bar 
document.getElementById("spaceBtn").addEventListener("click", () => {

    const words = typedText.trim().split(" ");

    const currentWord = words[words.length - 1];

    if(validNumbers[currentWord]) {
        typedText += " ";
        display.textContent = typedText;
    }
    else {
        alert("SPACE NOT AVAILABLE");
    }
});

// Back 
document.getElementById("backBtn").addEventListener("click", () => {

    typedText = "";
    display.textContent = "";
    result.textContent = "";

    alert("Enter Your Phone Number Again.");
});

// Enter
document.getElementById("enterBtn").addEventListener("click", () => {

    const words = typedText.trim().split(" ");

    let phoneNumber = "";

    for(let word of words){

        if(validNumbers[word]){
            phoneNumber += validNumbers[word];
        }
        else{
            alert(
                `"${word}" is not recognized.
                 Start over.`
            );

            typedText = "";
            display.textContent = "";

            return;
        }
    }

    if(phoneNumber.length !== 10){
        alert(
          "Phone number must contain exactly 10 numbers."
        );
        return;
    }

    result.textContent =
        `(${phoneNumber.slice(0,3)}) ${phoneNumber.slice(3,6)}-${phoneNumber.slice(6)}`;
});
