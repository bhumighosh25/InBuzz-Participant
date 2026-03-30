const mongoose = require("mongoose")

const dbconnect = async () => {
    try{
    await mongoose.connect(process.env.CONNECTION_STRING)
    console.log("db connected")
    }catch(err){
        console.log(`error from db_connect file ${err}`)
        process.exit(1)
    }
}
module.exports = dbconnect