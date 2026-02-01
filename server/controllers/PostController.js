const Post = require("../moduls/Post")

//create
const addPost = async (req, res) => {
    const { title, body } = req.body
    if (!title || !body)
        return res.status(400).json({ message: 'error: title and body are required' })
    const newPost = await Post.create({ title, body })
    res.json(newPost)
}

//read
const getAllPosts = async (req, res) => {
    const posts = await Post.find().lean()
    if (!posts)
        return res.status(400).json({ messange: 'no posts found' })
    res.json(posts)
}

//read
const getPostbyID = async (req, res) => {
    const { id } = req.params
    const returnPost = await Post.findById(id).lean()
    if (!returnPost)
        return res.status(400).json({ messange: 'post not found' })
    res.json(returnPost)
}

//update
const updatePostbyID = async (req, res) => {
    const { id } = req.params
    const { title, body } = req.body
    if (!title && !body)
        return res.status(400).json({ message: 'error: title or body are required' })
    const postToUpdate = await Post.findById(id).exec()
    if (!postToUpdate)
        return res.status(400).json({ messange: 'post not found' })
    postToUpdate.title = title
    postToUpdate.body = body
    const updated = await postToUpdate.save()
    res.json(`'${updated.name}' updated`)
}

//delete
const deletePostbyID = async (req, res) => {

    const { id } = req.params
    const deletepost = await Post.findById(id).exec()
    if (!deletepost)
        return res.status(400).json({ message: 'post not found' })
    const deleted = await deletepost.deleteOne()
    const reply = `Post:'${deleted.title}' id: ${deleted.id} deleted`
    res.json(reply)
}

module.exports = { getAllPosts, getPostbyID, updatePostbyID, deletePostbyID, addPost }


