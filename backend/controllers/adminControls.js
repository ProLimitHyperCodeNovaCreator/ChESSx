const userModel = require("../models/userModels");
const blogModel = require("../models/blogModels");
const commentModel = require("../models/commentModels");
const teamModel = require("../models/teamsSection");
const siteStatusModel = require("../models/siteState");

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
      image: req.body.image,
    });

    res.status(200).json({ message: "Blog created", blog: newBlog, user });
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
      return res.status(404).json({
        message:
          "Blog not deleted either it is not found or there is any other problem",
      });
    }
    await commentModel.deleteMany({ blog: blogId });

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

const banUser = async (req, res) => {
  try {
    const userId = req.params.id;
    console.log(userId);
    const bannedUser = await userModel.findByIdAndUpdate(userId, { isBanned: true });

    if (!bannedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User banned successfully", user: bannedUser });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

const unBanUser = async (req, res) => {
  try {
    const userId = req.params.id;
    console.log(userId);
    const unBannedUser = await userModel.findByIdAndUpdate(userId, { isBanned: false });

    if (!unBannedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User unbanned successfully" ,user: unBannedUser});
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

const showUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1; // default to page 1
    const limit = parseInt(req.query.limit) || 10; // default limit per page
    const skip = (page - 1) * limit;

    const users = await userModel
      .find({
        _id: { $ne: req.user._id },
      })
      .select("email role isBanned")
      .skip(skip)
      .limit(limit);

    const totalUsers = await userModel.countDocuments({
      _id: { $ne: req.user._id },
    });

    res.status(200).json({
      message: "Users loaded successfully",
      users,
      totalUsers,
      page,
      totalPages: Math.ceil(totalUsers / limit),
    });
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

    res
      .status(200)
      .json({ message: "User role updated successfully", updatedUser });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};

const createTeam = async (req, res) => {
  try {
    const user = req.user;
    if (!user || user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can create team" });
    }
    const data = req.body;
    const newTeamMember = await teamModel.create({
      name: data.name,
      designation: data.designation,
      image: data.image,
      linkedInUrl: data.linkedInUrl || "",
      instagramUrl: data.instagramUrl || "",
      email: data.email,
    });

    res.status(200).json({ message: "Team member created", team: newTeamMember });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
    
  }
};

const deleteTeam = async (req, res) => {
  try {
    const teamId = req.params.id;
    const deletedTeam = await teamModel.findByIdAndDelete(teamId);
    console.log(deleteTeam);
    if (!deletedTeam) {
      return res.status(404).json({
        message:
          "Team not deleted either it is not found or there is any other problem",
      });
    }

    res.status(200).json({ message: "Team deleted successfully" });  
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "internal server error", error: error.message });
  }
}

const updateTeam = async (req, res) => {
  try {
    const teamId = req.params.id;
    const { name, designation, image, linkedInUrl, instagramUrl, email } = req.body;
    const updatedTeam = await teamModel.findByIdAndUpdate(
      teamId,
      {
        name,
        designation,
        image,
        linkedInUrl,
        instagramUrl,
        email,
      },
      { new: true }
    );

    if (!updatedTeam) {
      return res.status(404).json({ message: "Team member not found" });
    }

    res
      .status(200)
      .json({ message: "Team member updated successfully", updatedTeam });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};


const toggleLiveState = async (req, res) => {
  try {
    const user = req.user;
    if (!user || user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    const { liveStatus } = req.body;
    const settings = await siteStatusModel.findOneAndUpdate({}, { formLive: liveStatus }, { upsert: true, new: true });
    res.status(200).json({ message: "Updated", live: settings.formLive });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};

module.exports = {
  blogPanel,
  showAll,
  banUser,
  unBanUser,
  deleteBlog,
  showUsers,
  updateUserRole,
  createTeam,
  deleteTeam,
  updateTeam,
  toggleLiveState,
};
