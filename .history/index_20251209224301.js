                                       //    Assignment2

// q1       
function currentFile_Dir() {
  console.log({
    File: __filename,
    Dir: __dirname
  });
}
currentFile_Dir();

// q2
const path=require("path")
function getFilePath(p){
   return path.basename(p);
}
console.log("q2. fileName ="+getFilePath("/user/files/report.pdf"));

//q3

//q4
function extfun(p){
  return path.extname(p)
}
console.log("q4. fileName ="+ extfun("/docs/readme.md"));

//q5
function detailfun(p){
  const {name,ext}= path.parse(p);
  return {name,ext};
}
console.log("q5.");

console.log(detailfun("/home/app/main.js"));
//q6
function checkAbsolute(p){
  
  return path.isAbsolute(p);
}
console.log("q6. "+checkAbsolute("/home/user/file.txt"));

//q7
function joinSegment(p1,p2,p3){
  
  return path.join(p1,p2,p3);
}
console.log("q7. "+joinSegment("src","components", "App.js"));

// q8
function resolvePath(p){
  return path.resolve(p);
}

console.log("q8. "+resolvePath("./index.js"));

//q9
function joinPaths(p1,p2){
  
  return path.join(p1,p2);
}
console.log("q7. "+joinPaths("/folder1", "folder2/file.txt"));

const fs=require("fs");
function deleFile(p){
    try{
      fs.unlinkSync(p);
        console.log("File deleted successfully");

       
  }
  catch(err){
       console.error("Error:", err);

  }
}
const fs = require("fs");

try {
  fs.unlinkSync("example.txt");   // delete file
  console.log("File deleted successfully");
} catch (err) {
  console.error("Error:", err);
}
