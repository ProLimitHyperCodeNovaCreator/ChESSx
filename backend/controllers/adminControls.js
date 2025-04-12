const userModel = require("../models/userModels");
const blogModel = require("../models/blogModels");
const commentModel = require("../models/commentModels");

const blogPanel = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await userModel.findById(userId);

    if (!user || user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can post blogs" });
    }

    const newBlog = await blogModel.create({
      title: req.body.title,
      content: req.body.content,
      author: userId,
    });

    res.status(200).json({ message: "Blog created", blog: newBlog });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};

const deleteBlog = async (req, res) => {
  try {
    const blogId = req.params.id;
    const deletedBlog = await blogModel.findByIdAndDelete(blogId);
    console.log(deleteBlog);
    if (!deletedBlog) {
      return res
        .status(404)
        .json({
          message:
            "Blog not deleted either it is not found or there is any other problem",
        });
    }
    await commentModel.deleteMany({blog: blogId});

    res.status(200).json({ message: "Blog deleted successfully" });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "internal server error", error: error.message });
  }
};

const showAll = async (req, res) => {
  try {
    const users = await userModel.find();
    res.status(200).json({ users });
  } catch (error) {
    res
      .status(500)
      .json({ message: "internal server error", error: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const deletedUser = await userModel.findByIdAndDelete(userId);
    if (!deletedUser) {
      return res
        .status(404)
        .json({
          message:
            "User not deleted either user is not found or there is any other problem",
        });
    }

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "internal server error", error: error.message });
  }
};

const showUsers = async (req, res) => {
  try {
    const users = await userModel.find({
      _id: { $ne: req.user._id },
    }).select("email role");
    res.status(200).json({ message: "Users loaded successfully", users });
  } catch (error) {
    res
      .status(500)
      .json({ message: "internal server error", error: error.message });
  }
};

const updateUserRole = async (req, res) => {
  try {
    const userId = req.params.id;
    const { role } = req.body; 
    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      { role },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User role updated successfully", updatedUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

module.exports = {
  blogPanel,
  showAll,
  deleteUser,
  deleteBlog,
  showUsers,
  updateUserRole,
};
