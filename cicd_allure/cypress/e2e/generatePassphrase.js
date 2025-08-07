// generatePassphrase.js
const crypto = require('crypto');
const passphrase = crypto.randomBytes(16).toString('hex');  // generate 16 bytes of random data
console.log(passphrase);