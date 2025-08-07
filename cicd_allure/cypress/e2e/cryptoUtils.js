const CryptoJS = require("crypto-js");

// replace this with your actual passphrase
//const passphrase = Cypress.env('GRP_passphrase');

//LOIS Test Env
const passphrase = Cypress.env('LOISTestEnvpassphrase');

//previve LOIS
//const passphrase = Cypress.env('LOISPrelivepassphrase');

//QS LOIS
//const passphrase = '1af20ac896521e17c00140fc97f77085';

function encrypt(message) {
    return CryptoJS.AES.encrypt(message, passphrase).toString();
}

function decrypt(cipherText) {
    const bytes = CryptoJS.AES.decrypt(cipherText, passphrase);
    return bytes.toString(CryptoJS.enc.Utf8);
}

module.exports = { encrypt, decrypt };