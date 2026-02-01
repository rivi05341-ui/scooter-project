const express=require("express")
const router=express.Router()
const Todo=require("../controllers/TodoController")

router.post("/",Todo.addTodo)//c
router.get("/",Todo.getAllTodos)//r
router.get("/:id",Todo.getTodosbyID)//r
router.put("/:id",Todo.updateTodobyID)//u
router.put("/updateComplete/:id", Todo.updateTodoComplete) //Urouter.put("/updateComplete/:id", Todo.updateTodoComplete) //U
router.delete("/:id",Todo.deleteTodobyID)//d

module.exports=router