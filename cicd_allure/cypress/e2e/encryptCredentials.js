// encryptCredentials.js
const CryptoJS = require('crypto-js');

const passphrase = '';
const client_id = '';  // replace with your actual username
const client_secret = '';  // replace with your actual password


function encrypt(message) {
    return CryptoJS.AES.encrypt(message, passphrase).toString();
}

console.log('Encrypted username:', encrypt(client_id));
console.log('Encrypted password:', encrypt(client_secret));

