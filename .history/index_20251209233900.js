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
const path=require("path");
const fs=require("fs")

function getFilePath(p){
   return path.basename(p);
}
console.log("q2. fileName =",getFilePath("/user/files/report.pdf"));

//q3

//q4
function extfun(p){
  return path.extname(p)
}
console.log("q4. fileName =",extfun("/docs/readme.md"));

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
console.log("q6. ",checkAbsolute("/home/user/file.txt"));

//q7
function joinSegment(p1,p2,p3){
  
  return path.join(p1,p2,p3);
}
console.log("q7. ",joinSegment("src","components", "App.js"));

// q8
function resolvePath(p){
  return path.resolve(p);
}

console.log("q8. ",resolvePath("./index.js"));

//q9
function joinPaths(p1, p2) {
  return path.join(p1, p2);
}
console.log("q9. joinPaths =", joinPaths("/folder1", "folder2/file.txt"));

//q10
function deleteFile(p) {
  try {
  
      fs.unlinkSync(p);
      return "File deleted successfully";
   
  } catch (err) {
    return "Error: " + err.message;
  }
}
console.log("q10. deleteFile =", deleteFile("/path/to/file.txt"));

//q11
function createDir(dir){
  try {
    fs.mkdirSync(dir, { recursive: true });
    return "Success";
  } catch (err) {
    return "Error: " + err.message;
  }
}
console.log("q11. " ,createDir("/newfolder"));
// q13
const EventEmitter = require('events');
const myEmitter = new EventEmitter();
myEmitter.on('start', () => {
  console.log('Welcome event triggered!');
});
myEmitter.emit('start');
//q15
const emitter = new EventEmitter();
emitter.on('login', (username) => {
  console.log(`User logged in: ${username}`);
});

emitter.emit('login', "Ahmed");

// q14
try{
const words=fs.readFileSync('./notes.txt',"utf-8");
console.log("q12."+words);


}catch(err){
  console.log("Error",err);
  
}
//q15
fs.writeFile('./async.txt', 'Async save', (err) => {
  if (err) {
    console.error('Error:', err);
    return;
  }
});
//q16
if (fs.existsSync("./notes.txt")) {
  console.log('File exists');
} else {
  console.log('File does not exist');
}
// q17
```javascript
import os from "os";

console.log("OS Type:", os.type());
console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());
console.log("CPU Info:", os.cpus().length, "cores");
console.log("Total Memory:", (os.totalmem() / 1024 / 1024).toFixed(2), "MB");
console.log("Free Memory:", (os.freemem() / 1024 / 1024).toFixed(2), "MB");
console.log("Uptime:", os.uptime(), "seconds");
console.log("User Info:", os.userInfo());
console.log("Home Dir:", os.homedir());
console.log("Hostname:", os.hostname());
console.log("Network Interfaces:", os.networkInterfaces());
```
