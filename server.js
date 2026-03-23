import http from "http";

http.createServer((req, resp) => {
    resp.write("<h1>Hello Sanjana </h1>");
    resp.end("Hello Harshit");
    }).listen(2700);