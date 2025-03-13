// Required packages
const puppeteer = require("puppeteer"); // For PDF generation
const path = require("path");
const fs = require("fs");
const XLSX = require("xlsx");

// Define the paths where files will be saved
const FILE_PATH = path.join(__dirname, "../orders.xlsx"); // Missing this line
const PDF_PATH = path.join(__dirname, "../orders.pdf");

// Function to generate PDF from order data
const generatePDF = async (jsonData) => {
  try {
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();

    // Create HTML content for PDF
    let htmlContent = `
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

// Function to download the PDF
const DownloadPDF = async (req, res) => {
  try {
    // Check if the Excel file exists
    if (!fs.existsSync(FILE_PATH)) {
      return res
        .status(404)
        .send("Excel file not found. Please generate it first.");
    }

    // Read from the Excel file
    const workbook = XLSX.readFile(FILE_PATH);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const jsonData = XLSX.utils.sheet_to_json(worksheet);

    if (!jsonData.length) {
      return res.status(404).send("No data found to generate PDF");
    }

    // Generate the PDF
    await generatePDF(jsonData);

    // Send the PDF file to the user
    res.download(PDF_PATH, "orders.pdf", (err) => {
      if (err) {
        console.error("PDF download error:", err);
        res.status(500).send("Error downloading PDF");
      }
      // Optionally delete the PDF after sending
      // fs.unlinkSync(PDF_PATH);
    });
  } catch (error) {
    console.error("Error generating PDF:", error);
    res.status(500).send("Error generating PDF file");
  }
};

module.exports = { DownloadPDF };
