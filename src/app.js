const  express=require("express")
const app=express();

app.use("/test",(req,res)=>{
    res.send("this is test page")
})
app.use((req,res)=>{
    res.send("this is home pagelllllllllllllllll");
})
app.listen(3000,()=>{
    console.log("server running succesfully on port:3000")
})