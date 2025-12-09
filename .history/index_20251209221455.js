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
console.log(detailfun("/home/app/main.js"));

console.log(detailfun("/home/app/main.js"));

function checkAbsolute(p){
  
  return path.isAbsolute(p);
}
console.log("q6. "checkAbsolute("/home/app/main.js"));

