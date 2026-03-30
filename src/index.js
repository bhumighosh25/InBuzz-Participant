const express=require("express")
const app=express()
require("dotenv").config()
const dbconnect=require("./config/dbconnect")
dbconnect()
// Server Start 
const PORT = process.env.PORT || 4444
try{
    app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`)
})
}catch(err){
    console.log(`error from index.js file ${err}`)
}