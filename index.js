// Modules
const path = require("node:path");
const fs = require("node:fs");
const EventEmitter = require("node:events");
const event = new EventEmitter();
const os = require("node:os");
const zlib = require("node:zlib");
const zipObject = zlib.createGzip();

//#region Question 1
console.log("============== Question 1 ================");
function logCurrentFilePathAndDirectory() {
  console.log({
    __filename,
    __dirname,
  });
}

logCurrentFilePathAndDirectory();

//#endregion

//#region Question 2
console.log("============== Question 2 ================");
function getFileName(filePath) {
  if (path.extname(filePath) === "") {
    console.log("Invalid File Path");
  } else {
    console.log(path.basename(filePath));
  }
}

getFileName(__filename);

//#region

//#region Question 3
console.log("============== Question 3 ================");
function buildPath({ dir, fileName, ext }) {
  console.log({ dir, fileName, ext });
  console.log(path.join(dir, fileName + ext));
}

buildPath({ dir: "/folder", fileName: "app", ext: ".js" });

//#endregion

//#region Question 4
console.log("============== Question 4 ================");
function getExtension(filePath) {
  let ext = path.extname(filePath);
  if (ext === "") {
    console.log("Invalid File Path");
  } else {
    console.log(ext);
  }
}
getExtension(__filename);
//#endregion

//#region Question 5
console.log("============== Question 5 ================");
function getFileNameAndExtension(filePath) {
  if (path.extname(filePath) === "") {
    console.log("Invalid File Path");
  } else {
    let nameAndExt = path.basename(filePath).split(".");
    console.log({ Name: nameAndExt[0], Ext: nameAndExt[1] });
  }
}
getFileNameAndExtension(__filename);
//#region

//#region Question 6
console.log("============== Question 6 ================");
console.log(path.isAbsolute("/home/user/file.txt"));

//#endregion

//#region Question 7
console.log("============== Question 7 ================");
function joinSegments(...segments) {
  let outputPath = path.join(...segments);
  console.log(outputPath);
}
joinSegments("src", "components", "App.js");
//#endregion

//#region Question 8
console.log("============== Question 8 ================");
let inputPath = "./index.js";
console.log(path.resolve(inputPath));

//#endregion

//#region Question 9
console.log("============== Question 9 ================");
const path1 = "/folder1";
const path2 = "/folder2/file.txt";
console.log(path.join(path1, path2));

//#endregion

//#region Question 10

/*
console.log("============== Question 10 ================");
const filePath = path.resolve("./file.txt");
fs.unlink(filePath, (err) => {
  if (err != null) {
    console.error(err);
  } else {
    console.log(`The ${path.basename(filePath)} is deleted`);
  }
});
*/

//#endregion

//#region Question 11

/*
console.log("============== Question 11 ================");
const dirPath = path.resolve("./folder");
try {
  fs.mkdirSync(dirPath);
  console.log("Success");
} catch (err) {
  console.error(err);
}
*/

//#endregion

//#region Question 12
console.log("============== Question 12 ================");
event.on("start", () => {
  console.log("Welcome Event Triggered!");
});

event.emit("start");
//#endregion

//#region Question 13
console.log("============== Question 13 ================");
event.on("login", ({ userName }) => {
  console.log(`User logged in: ${userName}`);
});

event.emit("login", { userName: "Ahmed" });

//#endregion

//#region Question 14
console.log("============== Question 14 ================");
try {
  const readFilePath = path.resolve("./notes.txt");
  let content = fs.readFileSync(readFilePath, { encoding: "utf-8" });
  console.log(content);
} catch (err) {
  console.error(err);
}

//#endregion

//#region Question 15
/*
console.log("============== Question 15 ================");
const writeFilePath = path.resolve("./async.txt");
fs.writeFile(writeFilePath, "Async Save", { encoding: "utf-8" }, (error) => {
  console.error(error);
});
*/
//#endregion

//#region Question 16
console.log("============== Question 16 ================");
const checkPath = path.resolve("./notes.txt");
let checkingResult = fs.existsSync(checkPath);
console.log({ checkingResult });
//#endregion

//#region Question 17
console.log("============== Question 17 ================");
console.log({ Platform: os.platform(), Arch: os.arch() });
//#endregion

//#region Question 18
/*
console.log("============== Question 18 ================");
const bigFilePath = path.resolve("./big.txt");
const readStream = fs.createReadStream(bigFilePath, {
  encoding: "utf-8",
  highWaterMark: 200,
});

readStream.on("data", (chuck) => {
  console.log("=================================");
  console.log(chuck);
  console.log("=================================");
});
*/

//#endregion

//#region Question 19
/*
console.log("============== Question 19 ================");
const sourceFilePath = path.resolve("./source.txt");
const readSrouceStream = fs.createReadStream(sourceFilePath, {
  encoding: "utf-8",
  highWaterMark: 50,
});
const destFilePath = path.resolve("./dest.txt");
const writeStream = fs.createWriteStream(destFilePath, { encoding: "utf-8" });

readSrouceStream.on("data", (chuck) => {
  console.log("=================================");
  console.log(chuck);
  writeStream.write(chuck);
  console.log("=================================");
});

*/

//#endregion

//#region Question 20
console.log("============== Question 20 ================");
const dataReadPath = path.resolve("./data.txt");
const dataReadStream = fs.createReadStream(dataReadPath, {
  encoding: "utf-8",
  highWaterMark:100,
});
const dataWritePath = path.resolve("./data.txt.gz");
const dataWriteStream = fs.createWriteStream(dataWritePath, {
  encoding: "utf-8",
});
dataReadStream.pipe(zipObject).pipe(dataWriteStream);

//#endregion
