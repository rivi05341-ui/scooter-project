const mongoose=require("mongoose")

const TodoSchema=mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    tags:{
        type:[String],
        required:false,  
    },
    completed:{
        type:Boolean,
        default:false,
        required:false
    }
},{timestamps:true})

module.exports=mongoose.model('Todo',TodoSchema)