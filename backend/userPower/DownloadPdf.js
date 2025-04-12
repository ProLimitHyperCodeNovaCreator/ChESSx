const puppeteer = require("puppeteer");
const path = require("path");
const fs = require("fs");
const ExcelJS = require("exceljs");

const FILE_PATH = path.join(__dirname, "../orders.xlsx");
const PDF_PATH = path.join(__dirname, "../orders.pdf");

// Function to generate PDF from JSON data
const generatePDF = async (jsonData) => {
  try {
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Order Data</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h2 { color: #333; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { padding: 8px; border: 1px solid #ddd; text-align: left; }
            th { background: #f2f2f2; }
          </style>
        </head>
        <body>
          <h2>Order List</h2>
          <table>
            <thead><tr>${Object.keys(jsonData[0])
              .map((key) => `<th>${key}</th>`)
              .join("")}</tr></thead>
            <tbody>
              ${jsonData
                .map(
                  (row) =>
                    `<tr>${Object.values(row)
                      .map((val) => `<td>${val}</td>`)
                      .join("")}</tr>`
                )
                .join("")}
            </tbody>
          </table>
        </body>
      </html>
    `;

    await page.setContent(htmlContent);
    await page.pdf({ path: PDF_PATH, format: "A4" });
    await browser.close();

    return PDF_PATH;
  } catch (error) {
    console.error("Error generating PDF:", error);
    throw error;
  }
};

// Main function to handle download route
const DownloadPDF = async (req, res) => {
  try {
    if (!fs.existsSync(FILE_PATH)) {
      return res.status(404).send("Excel file not found. Please generate it first.");
    }

    // Read Excel using ExcelJS
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(FILE_PATH);
    const worksheet = workbook.worksheets[0];

    const headers = [];
    const jsonData = [];

    worksheet.eachRow((row, rowNumber) => {
      const rowValues = row.values.slice(1); // Skip first empty cell
      if (rowNumber === 1) {
        headers.push(...rowValues);
      } else {
        const rowObject = {};
        headers.forEach((header, index) => {
          rowObject[header] = rowValues[index];
        });
        jsonData.push(rowObject);
      }
    });

    if (!jsonData.length) {
      return res.status(404).send("No data found to generate PDF");
    }

    await generatePDF(jsonData);

    res.download(PDF_PATH, "orders.pdf", (err) => {
      if (err) {
        console.error("PDF download error:", err);
        res.status(500).send("Error downloading PDF");
      }
      // fs.unlinkSync(PDF_PATH); // Optional delete
    });
  } catch (error) {
    console.error("Error generating PDF:", error);
    res.status(500).send("Error generating PDF file");
  }
};

module.exports = { DownloadPDF };
