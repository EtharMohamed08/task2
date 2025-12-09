                                //    Assignment2

// q1       
function currentFile_Dir() {
  console.log({
    File: __filename,
    Dir: __dirname
  });
}

currentFile_Dir();
const { log } = require("console");
// q2
const path=require("path")
function getFilePath(p){
   return path.basename(p);
}
getFilePath("/user/files/report.pdf");
console.log("q2.fileName");
