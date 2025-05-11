const ExcelJS = require("exceljs");
const fs = require("fs");
const path = require("path");

const FILE_PATH = path.join(__dirname, "../orders.xlsx");
const EVENT_FILE_PATH = path.join(__dirname, "../eventRegistrations.xlsx");

// Generic Excel to JSON Converter
const excelToJson = async (filePath) => {
  try {
    await fs.promises.access(filePath, fs.constants.R_OK);
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.worksheets[0];

    const headers = worksheet.getRow(1).values.slice(1); // Skip first empty cell
    const jsonData = [];

    worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
      if (rowNumber === 1) return; // Skip header row
      const rowData = {};
      const rowValues = row.values.slice(1); // Skip first empty cell
      headers.forEach((header, index) => {
        rowData[header] = rowValues[index] ?? "";
      });
      jsonData.push(rowData);
    });

    if (!jsonData.length) throw new Error("No data found in Excel file");
    return { headers, jsonData };
  } catch (error) {
    throw new Error("Error reading Excel file: " + error.message);
  }
};

// Generic File Downloader
const downloadFile = (res, filePath, fileName) => {
  res.download(filePath, fileName, (err) => {
    if (err) {
      console.error("File download error:", err);
      res.status(500).send("Error downloading file");
    }
  });
};

// Generic HTML Table Generator
const generateHTMLTable = (title, headers, data) => `
  <!DOCTYPE html>
  <html>
    <head>
      <title>${title}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; background-color: #f8f9fa; }
        table { width: 100%; border-collapse: collapse; background: #fff; margin: 20px 0; }
        th, td { padding: 10px; border: 1px solid #ddd; text-align: left; }
        th { background: #ffcc00; }
        td { white-space: pre-wrap; }
        h2 { margin-bottom: 10px; }
      </style>
    </head>
    <body>
      <h2>${title}</h2>
      <table>
        <thead>
          <tr>${headers.map((header) => `<th>${header}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${data
            .map(
              (row) =>
                `<tr>${headers
                  .map(
                    (header) =>
                      `<td>${
                        Array.isArray(row[header])
                          ? row[header].join(", ")
                          : row[header] ?? ""
                      }</td>`
                  )
                  .join("")}</tr>`
            )
            .join("")}
        </tbody>
      </table>
    </body>
  </html>
`;

// Download Excel File Handler
const handleDownload = async (req, res, filePath, fileName) => {
  try {
    await fs.promises.access(filePath, fs.constants.R_OK);
    downloadFile(res, filePath, fileName);
  } catch (error) {
    console.error("File not found:", error);
    res.status(404).send("Excel file not found. Please generate it first.");
  }
};

// View Excel as HTML Handler
const handleViewExcel = async (req, res, filePath, title) => {
  try {
    const { headers, jsonData } = await excelToJson(filePath);
    const tableHTML = generateHTMLTable(title, headers, jsonData);
    res.send(tableHTML);
  } catch (error) {
    console.error("Error viewing Excel file:", error);
    res.status(500).send(error.message);
  }
};

// Save Order Excel
const SaveAsExcel = (req, res) =>
  handleDownload(req, res, FILE_PATH, "orders.xlsx");

// View Order Excel
const ViewExcel = (req, res) =>
  handleViewExcel(req, res, FILE_PATH, "Order List");

// Save Event Excel
const SaveAsExcelEvent = (req, res) =>
  handleDownload(req, res, EVENT_FILE_PATH, "events.xlsx");

// View Event Excel
const ViewExcelEvent = (req, res) =>
  handleViewExcel(req, res, EVENT_FILE_PATH, "Registered Events List");

module.exports = { SaveAsExcel, ViewExcel, SaveAsExcelEvent, ViewExcelEvent };
