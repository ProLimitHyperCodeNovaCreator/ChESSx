const blogModel = require("../models/blogModels");
const commentModel = require("../models/commentModels");
const userModel = require("../models/userModels");
const teamModel = require("../models/teamsSection");
const siteStatusModel = require("../models/siteState");


const userPanel = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res
        .status(401)
        .json({ message: "Unauthorized: No user info available" });
    }

    const user = await userModel.findById(req.user._id).lean();
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    delete user.password;
    res.status(200).json({ message: "Hello!! User", user });
  } catch (error) {
    res
      .status(500)
      .json({ message: "internal server error", error: error.message });
  }
};

const showBlogs = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;

  try {
    const blogs = await blogModel.find()
      .populate("author", "email")
      .sort({ createdAt: -1 }) 
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await blogModel.countDocuments();

    res.status(200).json({
      blogs,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "internal server error", error: error.message });
  }
};

const writeComment = async (req, res) => {
  try {
    console.log("Request received from frontend");
    const blogId = req.params.id;
    const { comment } = req.body;
    const userId = req.user._id;
    console.log(blogId, " ", comment, " ", userId);

    const postComment = await commentModel.create({
      blog: blogId,
      content: comment,
      user: userId,
    });

    const populatedComment = await postComment.populate('user', 'name email');
    const updatedBlog = await blogModel.findOneAndUpdate(
      { _id: blogId },
      { $push: { comments: postComment._id } },
      { new: true }
    );

    console.log(updatedBlog);
    res.status(200).json({
      message: "Comment posted successfully",
      comment: populatedComment, 
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};


const showComments = async (req, res) => {
  const id = req.query.id;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  try {
    const [comments, totalComments] = await Promise.all([
      commentModel
        .find({ blog: id })
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .populate("user", "name email"),
      commentModel.countDocuments({ blog: id }),
    ]); 
    res.status(200).json({
      message: "Comments fetched successfully",
      comments,
      currentPage: page,
      totalPages: Math.ceil(totalComments / limit),
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "internal server error", error: error.message });
  }
};

const commentDelete = async (req, res) => {
  try {
    const { commentId, blogId } = req.params;
    const deletedComment = await commentModel.findOneAndDelete({
      _id: commentId,
    });
    const updatedBlog = await blogModel.findByIdAndUpdate(
      blogId,
      { $pull: { comments: commentId } },
      { new: true }
    );
    if (!deletedComment) {
      return res
        .status(404)
        .json({ message: "Server side error comment was not found" });
    } else if (!updatedBlog) {
      return res
        .status(404)
        .json({ message: "Server side error Blog was not found" });
    }
    res
      .status(200)
      .json({
        message: "Comment deleted successfully from server side",
        updatedblog: updatedBlog,
        deletedComment: deletedComment,
      });
  } catch (error) {
    res
      .status(500)
      .json({
        message:
          "There is an internal server error in deleting the comment in backend",
        error: error.message,
      });
  }
};

const likeBlog = async (req, res) => {
  const userId = req.user._id;
  const blog = await blogModel.findById(req.params.blogId);

  const alreadyLiked = blog.likes.includes(userId);
  if (alreadyLiked) {
    blog.likes = blog.likes.filter((id) => id.toString() !== userId.toString());
  } else {
    blog.likes.push(userId);
  }

  await blog.save();
  res.status(200).json({ message: alreadyLiked ? "Unliked" : "Liked" });
};

const showTeam = async (req, res) => {
  try {
    const team = await teamModel.find();
    res.status(200).json({ message: "Team loaded successfully", team });
  } catch (error) {
    res
      .status(500)
      .json({ message: "internal server error", error: error.message });
  }
};

const getLiveSatus = async (req, res) => {
  try {
    const settings = await siteStatusModel.findOne();
    res.status(200).json({message: "Fetched the form status", liveStatus: settings?.formLive });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};

module.exports = {
  userPanel,
  showBlogs,
  writeComment,
  showComments,
  commentDelete,
  likeBlog,
  showTeam,
  getLiveSatus,
};
