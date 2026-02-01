const User=require("../moduls/User")


//create
const addUser=async(req,res)=>{
    const {name,username,email,address,phone}=req.body
    if(!name || !username || !email || !address || !phone)
        return res.status(400).json({ message: 'error: all details are required'})
    const newUser= await User.create({name,username,email,address,phone})
    res.json(newUser)
}

//read
const getAllUsers=async(req,res)=>{
    const users = await User.find().lean()
    if (!users)
        return res.status(400).json({ messange:'no users found' })
    res.json(users)
}

//read
const getUsersbyID=async(req,res)=>{
    const {id}=req.params
    const returnUser= await Post.findById(id).lean()
    if(!returnUser)
        return res.status(400).json({ messange: 'user not found' })
    res.json(returnUser)
}

//update
const updateUserbyID=async(req,res)=>{
    const{id}=req.params
    const {name,username,email,address,phone}=req.body
    if(!name || !username || !email || !address || !phone)
        return res.status(400).json({ message: 'error: all details are required'})
    const userToUpdate= await User.findById(id).exec()
    if(!userToUpdate)
        return res.status(400).json({ messange: 'post not found' })
    userToUpdate.name=name
    userToUpdate.username=username
    userToUpdate.email=email
    userToUpdate.address=address
    userToUpdate.phone=phone
    const updated = await userToUpdate.save()
    res.json(`'${updated.name}' updated`)
}

//delete
const deleteUserbyID=async(req,res)=>{
    const {id}=req.params
    const deleteuser=await User.findById(id).exec()
    if(!deleteuser)
        return res.status(400).json({ message: 'user not found' })
    const deleted=await deleteuser.deleteOne()
    const reply=`Post:'${deleted.name}' id: ${deleted.id} deleted`
    res.json(reply)

}
module.exports={addUser,getAllUsers,getUsersbyID,updateUserbyID,deleteUserbyID}


