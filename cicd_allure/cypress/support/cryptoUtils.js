const CryptoJS = require("crypto-js");

// replace this with your actual passphrase
//const passphrase = Cypress.env('GRP_passphrase');
const passphrase = '23dff0dd44e87aa0018e720f06ac4a26';
function encrypt(message) {
    return CryptoJS.AES.encrypt(message, passphrase).toString();
}

function decrypt(cipherText) {
    const bytes = CryptoJS.AES.decrypt(cipherText, passphrase);
    return bytes.toString(CryptoJS.enc.Utf8);
}

module.exports = { encrypt, decrypt };