function getInput() {

    let name = document.getElementById("fullname").value.trim();
    let year = document.getElementById("year").value.trim();
    let course = document.getElementById("course").value.trim();
    let key = parseInt(document.getElementById("key").value);

    let error = document.getElementById("error");
    error.textContent = "";

    if (name === "" || year === "" || course === "" || isNaN(key)) {
        error.textContent = "Please fill in all fields.";
        return null;
    }

    if (key < 1 || key > 25) {
        error.textContent = "Key must be between 1 and 25.";
        return null;
    }

    let text = name.toUpperCase() + " | " + year + " | " + course.toUpperCase();

    document.getElementById("plaintext").textContent = text;

    return { text, key };
}


function caesarCipher(text, key, mode) {

    let result = "";

    for (let i = 0; i < text.length; i++) {

        let char = text[i];

        if (char >= "A" && char <= "Z") {

            let x = char.charCodeAt(0) - 65;

            if (mode === "encrypt") {
                x = (x + key) % 26;
            } else {
                x = (x - key + 26) % 26;
            }

            result += String.fromCharCode(x + 65);

        } else {
            result += char; // keep symbols and numbers
        }
    }

    return result;
}


function encrypt() {

    let data = getInput();
    if (!data) return;

    let output = caesarCipher(data.text, data.key, "encrypt");

    document.getElementById("result").textContent = output;
}


function decrypt() {

    let data = getInput();
    if (!data) return;

    let output = caesarCipher(data.text, data.key, "decrypt");

    document.getElementById("result").textContent = output;
}
// Dark Mode Toggle
function toggleDark() {
    document.body.classList.toggle("dark");
    document.body.classList.remove("contrast");
}


// High Contrast / Color Blind Mode
function toggleContrast() {
    document.body.classList.toggle("contrast");
    document.body.classList.remove("dark");
}
let fontSize = 14;

// Increase Font
function increaseFont() {
    if (fontSize < 20) {
        fontSize += 1;
        document.body.style.fontSize = fontSize + "px";
    }
}

// Decrease Font
function decreaseFont() {
    if (fontSize > 12) {
        fontSize -= 1;
        document.body.style.fontSize = fontSize + "px";
    }
}
