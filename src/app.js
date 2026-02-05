const express = require("express");

const app = express();
app.use("/", (req,res)=>{
    res.send("hello from the server  /  ....")
})
app.use("/hello", (req,res)=>{
    res.send("hello from the server hello....")
})

app.use("/test", (req,res)=>{
    res.send("hello from the server....")
})

app.listen(3000, ()=>{
    console.log("server is sucessfully listning on port 3000")
});

