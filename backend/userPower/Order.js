// const fs = require("fs");
// const xlsx = require("xlsx");
// const path = require("path");

// const EXCEL_FILE = "orders.xlsx";

// // Function to write data to Excel with retry logic
// const saveToExcel = (data) => {
//   return new Promise((resolve, reject) => {
//     const attemptSave = (retryCount = 0, maxRetries = 5) => {
//       try {
//         // Generate a unique temporary filename
//         const tempFile = `${EXCEL_FILE}.${Date.now()}.tmp`;
        
//         let workbook;
//         if (fs.existsSync(EXCEL_FILE)) {
//           try {
//             // Try to read the existing file
//             workbook = xlsx.readFile(EXCEL_FILE);
//           } catch (readError) {
//             // If file is locked, retry after delay
//             if (readError.code === 'EBUSY' && retryCount < maxRetries) {
//               setTimeout(() => attemptSave(retryCount + 1), 300 * (retryCount + 1));
//               return;
//             } else {
//               throw readError;
//             }
//           }
//         } else {
//           workbook = xlsx.utils.book_new();
//         }

//         // Get existing worksheet or create a new one
//         const sheetName = "Orders";
//         let worksheet;
        
//         if (workbook.Sheets[sheetName]) {
//           worksheet = workbook.Sheets[sheetName];
//           const orders = xlsx.utils.sheet_to_json(worksheet);
//           orders.push({
//             "Name": data.name,
//             "Email": data.email,
//             "Size": data.size,
//             "Quantity": data.quantity
//           });
//           worksheet = xlsx.utils.json_to_sheet(orders);
//         } else {
//           // First-time setup with headers
//           worksheet = xlsx.utils.json_to_sheet([{
//             "Name": data.name,
//             "Email": data.email,
//             "Size": data.size,
//             "Quantity": data.quantity
//           }]);
//         }

//         // Replace the sheet
//         xlsx.utils.book_append_sheet(workbook, worksheet, sheetName, true);

//         // Write to temporary file first
//         xlsx.writeFile(workbook, tempFile);
        
//         // Check if main file exists and try to delete it
//         if (fs.existsSync(EXCEL_FILE)) {
//           try {
//             fs.unlinkSync(EXCEL_FILE);
//           } catch (unlinkError) {
//             // If can't delete, retry
//             if (unlinkError.code === 'EBUSY' && retryCount < maxRetries) {
//               // Clean up temp file
//               if (fs.existsSync(tempFile)) {
//                 try { fs.unlinkSync(tempFile); } catch (e) { /* ignore */ }
//               }
//               setTimeout(() => attemptSave(retryCount + 1), 300 * (retryCount + 1));
//               return;
//             } else {
//               throw unlinkError;
//             }
//           }
//         }
        
//         // Rename temp file to target file
//         fs.renameSync(tempFile, EXCEL_FILE);
//         resolve();
//       } catch (error) {
//         if ((error.code === 'EBUSY' || error.code === 'EPERM') && retryCount < maxRetries) {
//           // Retry with exponential backoff
//           setTimeout(() => attemptSave(retryCount + 1), 300 * (retryCount + 1));
//         } else {
//           reject(error);
//         }
//       }
//     };

//     // Start the save attempt
//     attemptSave();
//   });
// };

// // Export as both Promise-based and callback-compatible
// module.exports = (data, callback) => {
//   if (callback && typeof callback === 'function') {
//     saveToExcel(data)
//       .then(() => callback(null))
//       .catch(err => callback(err));
//   } else {
//     return saveToExcel(data);
//   }
// };