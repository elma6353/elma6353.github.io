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

// Letter buttons
document.querySelectorAll(".key").forEach(button => {

    button.addEventListener("click", () => {

        typedText += button.textContent.toLowerCase();

        display.textContent = typedText;

        // Random color every click
        button.style.backgroundColor =
            `hsl(${Math.random()*360}, 80%, 70%)`;
    });
});

// Space bar only works after complete number words
document.getElementById("spaceBtn").addEventListener("click", () => {

    const words = typedText.trim().split(" ");

    const currentWord = words[words.length - 1];

    if(validNumbers[currentWord]) {
        typedText += " ";
        display.textContent = typedText;
    }
    else {
        alert("SPACE NOT AVAILABLE YET");
    }
});

// Worst backspace ever
document.getElementById("backBtn").addEventListener("click", () => {

    typedText = "";
    display.textContent = "";
    result.textContent = "";

    alert("Entire entry erased.");
});

// Enter button
document.getElementById("enterBtn").addEventListener("click", () => {

    const words = typedText.trim().split(" ");

    let phoneNumber = "";

    for(let word of words){

        if(validNumbers[word]){
            phoneNumber += validNumbers[word];
        }
        else{
            alert(
                `"${word}" is not a recognized number word.
                 Start over.`
            );

            typedText = "";
            display.textContent = "";

            return;
        }
    }

    if(phoneNumber.length !== 10){
        alert(
          "Phone number must contain exactly 10 spelled-out numbers."
        );
        return;
    }

    result.textContent =
        `(${phoneNumber.slice(0,3)}) ${phoneNumber.slice(3,6)}-${phoneNumber.slice(6)}`;
});
