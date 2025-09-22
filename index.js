const alphabet = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j',
                  'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't',
                  'u', 'v', 'w', 'x', 'y', 'z'];
const alphabet_backwards = ['z', 'y', 'x', 'w', 'v', 'u', 't', 's', 'r', 'q',
                            'p', 'o', 'n', 'm', 'l', 'k', 'j', 'i', 'h', 'g',
                            'f', 'e', 'd', 'c', 'b', 'a'];

function encrypt(original_text, shift_amount) {
    let encrypted_message = "";
    for (let i = 0; i < original_text.length; i++) {
        const letter = original_text[i];
        if (!alphabet_backwards.includes(letter)) {
            encrypted_message += letter;
        } else {
            let num = alphabet.indexOf(letter);
            num += shift_amount;
            num %= alphabet.length;
            encrypted_message += alphabet[num];
        }
    }
    return encrypted_message;
}

function decrypt(original_text, shift_amount) {
    let decoded_message = "";
    for (let i = 0; i < original_text.length; i++) {
        const letter = original_text[i];
        if (!alphabet_backwards.includes(letter)) {
            decoded_message += letter;
        } else {
            let num = alphabet_backwards.indexOf(letter);
            num += shift_amount;
            num %= alphabet_backwards.length;
            decoded_message += alphabet_backwards[num];
        }
    }
    return decoded_message;
}

function caesar(direction, text, shift) {
    if (direction === "encode") {
        return encrypt(text, shift);
    } else if (direction === "decode") {
        return decrypt(text, shift);
    }
}

document.getElementById('submit').addEventListener('click', function() {
    const direction = document.getElementById('direction').value;
    const message = document.getElementById('message').value.toLowerCase();
    const shift = parseInt(document.getElementById('shift').value);

    if (message && !isNaN(shift)) {
        const result = caesar(direction, message, shift);
        document.getElementById('result').textContent = `Result: ${result}`;
    } else {
        document.getElementById('result').textContent = "Please enter valid inputs.";
    }
});
