const express=require("express")
const router=express.Router()
const User=require("../controllers/UserController")

router.post("/",User.addUser)//c
router.get("/",User.getAllUsers)//r
router.get("/:id",User.getUsersbyID)//r
router.put("/:id",User.updateUserbyID)//u
router.delete("/:id",User.deleteUserbyID)//d

module.exports=router