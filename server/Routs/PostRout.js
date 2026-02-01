const express=require("express")
const router=express.Router()
const Post=require("../controllers/PostController")

router.post("/",Post.addPost)//c
router.get("/",Post.getAllPosts)//r
router.get("/:id",Post.getPostbyID)//r
router.put("/:id",Post.updatePostbyID)//u
router.delete("/:id",Post.deletePostbyID)//d
module.exports=router
