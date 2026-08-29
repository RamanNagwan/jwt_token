import mongoose from "mongoose";

const schema = mongoose.Schema({
    name: { type: String },
    email: { type: String },
    password: { type: String }
});

const User = mongoose.model('users',schema);

export default User;