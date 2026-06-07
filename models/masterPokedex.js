const mongoose = require("mongoose");
const masterPokedexSchema = new mangoose.Schema({
    "pokedexNumber": Number,
    "name": String,
    "types": [String],
    "baseStats": Object,
    "sprite": String,
    "generation": Number,
    "createdAt": Date,
    "updatedAt": Date,
})
module.exports = mongoose.model("masterPokedex", masterPokedexSchema );