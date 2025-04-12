const XLSX = require("xlsx");
const fs = require("fs");
const path = require("path");

// Define a constant file path relative to your project
const FILE_PATH = path.join(__dirname, "../orders.xlsx");

const SaveAsExcel = async (req, res) => {
  try {
    // Send file as a response
    res.download(FILE_PATH, "orders.xlsx", (err) => {
      if (err) {
        console.error("File download error:", err);
        res.status(500).send("Error downloading file");
      }
      // Note: We're NOT deleting the file after sending
    });
  } catch (error) {
    console.error("Error generating Excel file:", error);
    res.status(500).send("Error generating Excel file");
  }
};

const ViewExcel = async (req, res) => {
  try {
    // Check if the file exists at our predefined path
    if (!fs.existsSync(FILE_PATH)) {
      return res
        .status(404)
        .send(
          "Excel file not found. Please generate it first by using the SaveAsExcel function."
        );
    }

    const workbook = XLSX.readFile(FILE_PATH);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];

    // Convert Excel data to JSON
    const jsonData = XLSX.utils.sheet_to_json(worksheet);

    if (!jsonData.length) {
      return res.status(404).send("No data found in Excel file");
    }

    // Convert JSON data to HTML table
    let tableHTML = `
            <html>
            <head>
                <title>Order Data</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; background-color: #f8f9fa; }
                    table { width: 100%; border-collapse: collapse; background: #fff; }
                    th, td { padding: 10px; border: 1px solid #ddd; text-align: left; }
                    th { background: #ffcc00; }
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

    res.send(tableHTML);
  } catch (error) {
    console.error("Error viewing Excel file:", error);
    res.status(500).send("Error viewing Excel file");
  }
};

module.exports = { SaveAsExcel, ViewExcel };
