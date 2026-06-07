const mongoose = require("mongoose");
const PartySlotSchema = new mongoose.Schema({
    "nickname": String,
    "level": Number,
    "currentHp": Number,
    "moves": [String],
    "caughtAt": Date,

})
const trainerSchema = new mongoose.Schema({
    "username": String,
    "email": String,
    "password": String,
    "party": [PartySlotSchema],
    "hometown": String,
    "createdAt": Date,
    "updatedAt": Date,
})
module.exports = mongoose.model("Trainer", trainerSchema);