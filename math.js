// const add = (a, b) => {
  //  return a + b;
//};
//module.exports = add;

//import fs from "fs";
//fs.writeFileSync("module.txt", "This file is module file");

const { log } = require("console");
const  EventEmitter = require("events");
const emitter = new  EventEmitter();

emitter.on("greet", (arg) => {
  log("Hello" + arg.name + " and she is my " + arg.status);
});
emitter.emit("greet", {name: "Sanjana", status: "Crush"});