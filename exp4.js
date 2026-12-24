const fs = require('fs');

// Create file
fs.writeFileSync('student.txt', 'Name: Priyanshi');

// Read file
console.log("File Content:");
console.log(fs.readFileSync('student.txt', 'utf8'));

// Update file
fs.appendFileSync('student.txt', '\nCourse: CSE');

// Read updated file
console.log("Updated Content:");
console.log(fs.readFileSync('student.txt', 'utf8'));

// Delete file
fs.unlinkSync('student.txt');

console.log("File Deleted Successfully");