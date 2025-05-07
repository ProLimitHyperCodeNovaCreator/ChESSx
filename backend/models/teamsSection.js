const mongoose = require("mongoose");

const teamSchema = mongoose.Schema({
    name:{
        type: String,
        required: true,
    },
    designation:{
        type: String,
        required: true,
    },
    image:{
        type: String,
        required: true,
    },
    linkedInUrl:{
        type: String,
        default: ""
    },
    instagramUrl:{
        type: String,
        default: ""
    },
    email:{
        type: String,
        required: true,
    }
});

module.exports = mongoose.model("teamMember", teamSchema);