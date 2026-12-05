const express=require("express");
const app=express();
const port=process.env.PORT || 3000;
app.use(express.static("frontend"));
console.log("i am inserver.js");
console.log("i am in earth");
app.listen(port,function(){
    console.log("server is running on port http://localhost:"+port);
});