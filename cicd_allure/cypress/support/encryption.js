class encryption {

    // this methode encodes a string
    encode(string) {
        let passPhrase = 5
        let encodedString = ""
        let duplicate = passPhrase

        for (let i = 0; i < string.length; ++i) {
            
            let ASCIIValue = string[i].charCodeAt(0)

            // if new ASCIIValue exceeds z
            if  (ASCIIValue + passPhrase > 122) {
                k = k - (122 - ASCIIValue)
                k = k % 26

                encodedString = encodedString + String.fromCharCode(96 + passPhrase)
            } else {
                encodedString = encodedString + String.fromCharCode(ASCIIValue + passPhrase)
            }
            passPhrase = duplicate
        }
        return encodedString
    }

    // this method decodes a string
    decode(codedString) {
        let passPhrase = 5
        let decodedString = ""

        for (let i = 0; i < codedString.length; ++i) {
            
            let ASCIIValue = codedString[i].charCodeAt(0)
            let duplicate = passPhrase

            if (ASCIIValue-passPhrase < 97 && ASCIIValue-passPhrase > 91) {
                decodedString = decodedString + String.fromCharCode(ASCIIValue + 21)
            } else {
                decodedString = decodedString + String.fromCharCode(ASCIIValue - passPhrase)
            }

            
            
            passPhrase = duplicate
        }
        return decodedString       
    }
}

export const crypt = new encryption()