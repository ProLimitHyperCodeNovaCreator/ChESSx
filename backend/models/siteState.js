const mongoose = require('mongoose');

const siteStateSchema = new mongoose.Schema({
    formLive: {
        type: Boolean,
        default: false,
    },
});
const SiteState = mongoose.model('SiteState', siteStateSchema);
module.exports = SiteState;