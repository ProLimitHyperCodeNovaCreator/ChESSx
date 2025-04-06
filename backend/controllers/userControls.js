const blogModel = require('../models/blogModels');
const commentModel = require('../models/commentModels');

const userPanel = (req,res)=>{
    try {
        console.log("hello user");
        res.status(200).json({message: "Helloo!! User", user: req.user});
    } catch (error) {
        res.status(500).json({message: "internal server error", error: error.message});
    }
}

const showBlogs = async(req,res)=>{
    try {
        const blogs = await blogModel.find();
        res.status(200).json({message: "Blogs loaded successfully", blogs: blogs});
    } catch (error) {
        res.status(500).json({message: "internal server error", error: error.message});
    }
}

const writeComment = async(req,res)=>{
    try {
        console.log("Request received from frontend");
        const blogId = req.params.id;
        const {comment} = req.body;
        const userId = req.user._id;
        console.log(blogId, " ", comment, " ", userId);
        const postComment = await commentModel.create({
            blog: blogId,
            content: comment,
            user: userId
        });
        console.log(postComment);
        const updatedBlog = await blogModel.findOneAndUpdate(
            {_id: blogId},
            {$push: {comments: postComment._id}}, 
            {new: true}
        );
        console.log(updatedBlog);
        res.status(200).json({message: 'Comment posted successfully', comment: postComment});
    } catch (error) {
        res.status(500).json({message: 'Internal server error'});
    }
}

const showComments = async(req,res)=>{
    try {
        const blogId = req.params.id;
        const blogs = await blogModel.findById(blogId).populate("comments");
        res.status(200).json({message: "comments loaded successfully", comments: blogs.comments || []});
    } catch (error) {
        res.status(500).json({message: "internal server error", error: error.message});
    }
}

const commentDelete = async(req,res)=>{
    try {
        const {commentId, blogId} = req.params;
        const deletedComment = await commentModel.findOneAndDelete({_id: commentId});
        const updatedBlog = await blogModel.findByIdAndUpdate(blogId,{$pull: {comments: commentId}}, {new: true});
        if(!deletedComment){
            return res.status(404).json({message: "Server side error comment was not found"});
        }else if(!updatedBlog){
            return res.status(404).json({message: "Server side error Blog was not found"});
        }
        res.status(200).json({message: "Comment deleted successfully from server side", blog: newBlog});
    } catch (error) {
        res.status(500).json({message: "There is an internal server error in deleting the comment in backend", error: error.message});
    }
}

const likeBlog = async (req, res) => {
    try {
        const { blogId } = req.params; 
        const { isLiked } = req.body;   
        const userId = req.user._id; 

        let blog;
        if (isLike) {
            blog = await blogModel.findByIdAndUpdate(
                blogId,
                { $addToSet: { likes: userId } }, 
                { new: true }
            );
            return res.status(200).json({ message: "Liked the blog", blog });
        } else {
            blog = await blogModel.findByIdAndUpdate(
                blogId,
                { $pull: { likes: userId } },
                { new: true }
            );
            return res.status(200).json({ message: "Unliked the blog", blog });
        }
    } catch (error) {
        res.status(500).json({ message: "Error liking the blog", error: error.message });
    }
};


module.exports = {
    userPanel,
    showBlogs,
    writeComment,
    showComments,
    commentDelete,
    likeBlog
};