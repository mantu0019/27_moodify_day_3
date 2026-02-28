const mongoose = require("mongoose")

const blackSchema = new mongoose.Schema({
    token:{
        type:String,
        required:[true,"token required for blacklisting"]
    }

},{timestamps:true})


const blackModel = mongoose.model("blackListing",blackSchema)


module.exports = blackModel;