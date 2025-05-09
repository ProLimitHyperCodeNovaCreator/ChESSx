const puppeteer = require("puppeteer");
const path = require("path");
const fs = require("fs");
const ExcelJS = require("exceljs");

const FILE_PATH = path.join(__dirname, "../orders.xlsx");
const PDF_PATH = path.join(__dirname, "../orders.pdf");
const EVENT_FILE_PATH = path.join(__dirname, "../eventRegistrations.xlsx");
const EVENT_PDF_PATH = path.join(__dirname, "../eventRegistrations.pdf");

let browserInstance;

// Initialize Puppeteer Browser
const initializeBrowser = async () => {
  if (!browserInstance) {
    browserInstance = await puppeteer.launch({ headless: true });
  }
  return browserInstance;
};

// HTML Template Generator
const generateHTML = (title, jsonData) => `
  <!DOCTYPE html>
  <html>
    <head>
      <title>${title}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        h2 { color: #333; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { padding: 8px; border: 1px solid #ddd; text-align: left; }
        th { background: #f2f2f2; }
        td { white-space: pre-wrap; }
      </style>
    </head>
    <body>
      <h2>${title}</h2>
      <table>
        <thead>
          <tr>${Object.keys(jsonData[0])
            .map((key) => `<th>${key}</th>`)
            .join("")}</tr>
        </thead>
        <tbody>
          ${jsonData
            .map(
              (row) =>
                `<tr>${Object.values(row)
                  .map(
                    (val) =>
                      `<td>${Array.isArray(val) ? val.join(", ") : val}</td>`
                  )
                  .join("")}</tr>`
            )
            .join("")}
        </tbody>
      </table>
    </body>
  </html>
`;

// Excel to JSON Converter
const excelToJson = async (filePath) => {
  try {
    if (!fs.existsSync(filePath) || fs.statSync(filePath).size === 0) {
      throw new Error("Excel file not found or empty.");
    }

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.worksheets[0];

    const headers = worksheet.getRow(1).values.slice(1);
    const jsonData = [];

    worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
      if (rowNumber === 1) return;
      const rowObject = {};
      const rowValues = row.values.slice(1);

      headers.forEach((header, index) => {
        rowObject[header] = Array.isArray(rowValues[index])
          ? rowValues[index].join(", ")
          : rowValues[index];
      });
      jsonData.push(rowObject);
    });

    if (!jsonData.length) {
      throw new Error("No data found to generate PDF.");
    }

    return jsonData;
  } catch (error) {
    throw new Error("Error reading Excel file: " + error.message);
  }
};

// PDF Generator
const generatePDF = async (title, jsonData, outputPath) => {
  try {
    const browser = await initializeBrowser();
    const page = await browser.newPage();
    const htmlContent = generateHTML(title, jsonData);

    await page.setContent(htmlContent);
    await page.pdf({ path: outputPath, format: "A4" });
    await page.close();

    return outputPath;
  } catch (error) {
    throw new Error("Error generating PDF: " + error.message);
  }
};

// PDF Download Handler
const downloadPDF = (res, filePath, fileName) => {
  res.download(filePath, fileName, (err) => {
    if (err) {
      console.error("PDF download error:", err);
      res.status(500).send("Error downloading PDF");
    }
  });
};

// Download PDF Route for Orders
const DownloadPDF = async (req, res) => {
  try {
    const jsonData = await excelToJson(FILE_PATH);
    await generatePDF("Order List", jsonData, PDF_PATH);
    downloadPDF(res, PDF_PATH, "orders.pdf");
  } catch (error) {
    console.error(error.message);
    res.status(500).send(error.message);
  }
};

// Download PDF Route for Event Registrations
const DownloadPDFEvent = async (req, res) => {
  try {
    const jsonData = await excelToJson(EVENT_FILE_PATH);
    await generatePDF("Event Registrations", jsonData, EVENT_PDF_PATH);
    downloadPDF(res, EVENT_PDF_PATH, "event_registrations.pdf");
  } catch (error) {
    console.error(error.message);
    res.status(500).send(error.message);
  }
};

// 🧹 Cleanup on Server Shutdown
process.on("exit", async () => {
  if (browserInstance) await browserInstance.close();
});

module.exports = { DownloadPDF, DownloadPDFEvent };
