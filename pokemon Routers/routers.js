const express = require("express");
const router = express.Router();
const { 
    deletePokemon,
    getPokemon,
    getPokemonById,
    postPokemon,
    PutPokemon} = require("../controllers")
router.post("/", postPokemon);
router.get("/", getPokemon);
router.get("/:id", getPokemonById);
router.put("/:id", PutPokemon);
router.delete("/", deletePokemon);

module.exports = router;