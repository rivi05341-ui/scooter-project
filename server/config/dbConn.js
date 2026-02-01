const mongoose = require("mongoose")

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/2025_327738811_node")//dotenv
    } catch (err) {
        console.error("error connection to DB\n" + err)
    }
}

module.exports=connectDB
