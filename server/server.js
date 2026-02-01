const express = require("express")
const cors = require("cors")
const mongoose=require("mongoose")
const corsOptions = require("./config/corsOptions")
const connectDB=require("./config/dbConn")

const app = express()

const PORT = process.env.PORT || 7000

connectDB();
//middlewars


app.use(cors(corsOptions))
app.use(express.json())

app.get("/",(req,res)=>{
    res.json("home page")
})
app.use("/api/post",require("./Routs/PostRout"))
app.use("/api/todo",require("./Routs/TodoRout"))
app.use("/api/user",require("./Routs/UserRout"))

mongoose.connection.once('open', () => {
    console.log("Connected to MongoDB")
    app.listen(PORT, () => console.log(`Server running on port
    ${PORT}`))
})
mongoose.connection.on('error', err => {
    console.log(err)
})


