const { defineConfig } = require("cypress");
const allureWriter = require('@shelex/cypress-allure-plugin/writer');
const otplib = require("otplib");
//const {downloadFile} = require('cypress-downloadfile/lib/addPlugin'); //to do: npm install cypress-downloadfile
const fs = require("fs");
const path = require('path')
const pdf = require('pdf-parse'); //to do: install the modoule: npm i pdf-parse
const xlsx = require("xlsx");
const { log } = require("console");
require('dotenv').config();
const readPdf = (pathToPdf) => {
  return new Promise((resolve) => {
    const pdfPath = path.resolve(pathToPdf)
    let dataBuffer = fs.readFileSync(pdfPath);
    pdf(dataBuffer).then(function ({ text }) {
      resolve(text)
    });
  })
}

// Function to save binary data as a PDF file
const savepdf = (filename, binaryData) => {

  return new Promise((resolve) => {
    const pdfPath = path.resolve(filename, binaryData)
    fs.writeFile(filename, binaryData, { encoding: 'binary' }, (err) => {
      console.log('PDF file saved successfully!');

    })
  })
}

function readDataFromExcel(data) {

  const workbook = xlsx.readFile(data.filePath, { dateNF: 'mm/dd/yyyy' });
  const worksheet = workbook.Sheets[data.sheetName];
  return xlsx.utils.sheet_to_json(worksheet, { raw: false });
}
module.exports = defineConfig({
  viewportWidth: 1000,
  viewportHeight: 660,
  projectId: 'q1xotk',
  reporter: 'cypress-mochawesome-reporter',
  retries: {
    // Configure retry attempts for `cypress run`
    // Default is 0
    runMode: 1,
    // Configure retry attempts for `cypress open`
    // Default is 0
    openMode: 1,
  },
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      //task for download files
      // on('task', {downloadFile})
      on('task', { readPdf });
      on('task', { savepdf });
      on("task", {
        generateToken(secret) {
          return otplib.authenticator.generate(secret);
        },
      });
      on("task", {
        readDataFromExcel: readDataFromExcel,
      })

      on("task", {
        setAccesstoken: (val) => {

          return (accessToken = val)
        },

        getAccesstoken: () => {
          return accessToken

        },
      });
    //require("cypress-mochawesome-reporter/plugin")(on);
      allureWriter(on, config);
      return config;

    },

    baseUrl: 'https://aposnf-operational-test.vwapps.run/handshake/',
    env: {
      ...process.env,
      Username: '{{Vanguard_Username}}',
      Password: '{{Vanguard_Password}}',
      baseURL: "https://grp-prelive.volkswagenag.com/",
      grpUser: '{{GRP_Username}}',
      grpPassword: 'System.getenv("GRP_PASSWORD")',
      LOISTestEnv: 'https://api-aposnf-test.vwapps.run/',
      LOISPreliveEnv: 'https://api-aposnf-prelive.vwapps.run/',
      LOISQSEnv: 'https://api-aposnf-qs.vwapps.run/',
      NODE_ENV: 'a'
    },
    experimentalStudio: true,
    chromeWebSecurity: false,
    experimentalSessionAndOrigin: true,
    cacheAcrossSpecs: true,
    screenshotOnRunFailure: true,
    experimentalShadowDomSupport: true

  },
});


