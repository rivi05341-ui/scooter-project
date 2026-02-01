const Todo = require("../moduls/Todo")
const mongoose = require('mongoose')


const addTodo = async (req, res) => {
    console.log("Request Body:", req.body);
    const { title, tags, completed } = req.body;
    if (!title)
        return res.status(400).json({ message: 'error: title is required' });

    const newPost = await Todo.create({ title, tags, completed });
    res.json(newPost);
};


//read
const getAllTodos = async (req, res) => {
    const todos = await Todo.find().lean()
    if (!todos)
        return res.status(400).json({ messange: 'no todos found' })
    res.json(todos)
}

//read
const getTodosbyID = async (req, res) => {
    const { id } = req.params
    const returnPost = await Todo.findById(id).lean()
    if (!returnPost)
        return res.status(400).json({ messange: 'todo not found' })
    res.json(returnPost)
}


//update-1
const updateTodobyID = async (req, res) => {
    const { id } = req.params
    const { title, tags, completed } = req.body
    if (!title)
        return res.status(400).json({ message: "Error! title is required" })
    const returnTodo = await Todo.findById(id).exec()
    if (!returnTodo)
        return res.status(404).json({ message: "Error! Todo not found" })
    returnTodo.title = title
    if (tags)
        returnTodo.tags = tags
    if (completed)
        returnTodo.completed = completed
    const updatedTodo = await returnTodo.save()
    res.json(`${updatedTodo.title} updated`)
}

//update-2
const updateTodoComplete = async (req, res) => {
    const { id } = req.params
    const todo = await Todo.findById(id).exec()
    if (!todo)
        return res.status(400).json({ message: 'Todo not found' })
    todo.completed = !todo.completed
    const updatedTodo = await todo.save()
    res.json(`'${updatedTodo.title}' updated`)
}

// delete
const deleteTodobyID = async (req, res) => {
    const { id } = req.params
    const deletepost = await Todo.findById(id).exec()
    if (!deletepost)
        return res.status(400).json({ message: 'todo not found' })
    const deleted = await deletepost.deleteOne()
    const reply = `Post:'${deleted.title}' id: ${deleted._id} deleted`
}

module.exports = { addTodo, getAllTodos, getTodosbyID, updateTodobyID, deleteTodobyID ,updateTodoComplete}


