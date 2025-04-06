const mongoose = require('mongoose');
const User = require('./userModels');

const BlogSchema = mongoose.Schema({
    title:{
        required: true,
        type: String
    },
    content:{
        required: true,
        type: String
    },
    author:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: 'true',
        validate:{
            validator: async function(authorId) {
                const user = await User.findById(authorId);
                if(!user) return false;
                return user.role === 'admin';
            },
            message: 'Only admin can post Blogs'
        }
    },
    likes: [{type: mongoose.Schema.Types.ObjectId, ref: 'user'}],
    comments: [{type: mongoose.Schema.Types.ObjectId, ref: 'comment'}]
},{
    timestamps: true
});

module.exports=mongoose.model("blog", BlogSchema);