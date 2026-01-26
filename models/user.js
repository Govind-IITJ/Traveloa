const { required } = require("joi");
const mongoose = require("mongoose");
const { default: passportLocalMongoose } = require("passport-local-mongoose");
const Schema = mongoose.Schema;
let imageUrl = "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80";

// username and password are bydefault present in schema
const userSchema = new Schema({
    email:{
        type:String,
        required:true
    },
    profileUrl: {
      type: String,
      default:
        imageUrl,
      set: (v) =>
        v === ""
          ? imageUrl
          : v,
    }
});

userSchema.plugin(passportLocalMongoose);
module.exports = mongoose.model("User", userSchema);