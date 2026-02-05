const express = require("express");

const app = express();
// app.get("/user", (req,res)=>{
//     console.log(req.query, "test")
//     res.send({firstName:"rajesh", lastName:"gole", email:"xyz@gmail.com"})
// })
app.get("/user/:id/:age", (req,res)=>{
    console.log(req.params, "test1")
    res.send({firstName:"rajesh", lastName:"gole", email:"xyz@gmail.com"})
})
app.post("/user", (req,res)=>{
    res.send("data successfullysaved to databse")
})
app.delete("/user", (req,res)=>{
    res.send("data successfully deleted from databse")
})
// app.use("/hello", (req,res)=>{
//     res.send("hello from the server hello....")
// })

app.use("/test", (req,res)=>{
    res.send("hello from the server....")
})

app.listen(3000, ()=>{
    console.log("server is sucessfully listning on port 3000")
});

