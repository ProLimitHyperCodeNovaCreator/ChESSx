const userModel = require("../models/userModels");
const blogModel = require("../models/blogModels");

const blogPanel = async (req,res)=>{
    try {
        const {title,content}=req.body;
        console.log("Blog panel user id: ", req.user._id)
        const blog = await blogModel.create({
           title,
           content,
           author: req.user._id
        });
        res.status(200).json({ message: "Blog created successfully" , blog: blog});
    } catch (error) {
        res.status(500).json({message: "internal server error", error: error.message});
    }
}

const deleteBlog = async(req,res)=>{
    try {
        const blogId = req.params.id;
        const deletedBlog= await blogModel.findByIdAndDelete(blogId);
        if(!deletedBlog){
            return res.status(404).json({message: 'Blog not deleted either it is not found or there is any other problem'});
        }

        res.status(200).json({message: 'Blog deleted successfully'});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "internal server error", error: error.message});
    }
}

const showAll = async(req,res)=>{
    try {
        const users = await userModel.find();
        res.status(200).json({users});
    } catch (error) {
        res.status(500).json({message: "internal server error", error: error.message});
    }
}

const deleteUser = async(req,res)=>{
    try {
        const userId = req.params.id;
        const deletedUser = await userModel.findByIdAndDelete(userId);
        if(!deletedUser){
            return res.status(404).json({message: 'User not deleted either user is not found or there is any other problem'});
        }

        res.status(200).json({message: 'User deleted successfully'});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "internal server error", error: error.message});
    }
}

module.exports = {
    blogPanel,
    showAll,
    deleteUser,
    deleteBlog
};