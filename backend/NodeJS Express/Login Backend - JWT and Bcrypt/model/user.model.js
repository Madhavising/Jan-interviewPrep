const mongoose = require ("mongoose")

const UserSchema = mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true},
    password: {type: String, required: true},
    phone: {type: Number, required: false},
    company: {type: String, required: false}
})

const User = new mongoose.model("mvc", UserSchema)
module.exports = User