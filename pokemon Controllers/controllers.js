const Pokemon = require("../models/masterPokedex");
exports.getPokemon = async (req,res) => {
    const pokemons = await Pokemon.find();
    res.json(pokemons);
}
exports.getPokemonById = async (req,res) =>{  
    try{
        const pokemon = await Pokemon.findById(req.params.id);
        if(!pokemon){
            return res.status(404).json({"message": "pokemon not found"})
        }
        res.status(200).json(pokemon);
    }
    catch(error){
        return res.status(400).json({error : "id format not valid"});
    }
    
}
exports.postPokemon = async (req,res) => {
    try{const pokemon = await Pokemon.create(req.body);
    if(!pokemon){
        return res.status(400).json({
            error : "please make sure to fill all the data with the right format"})        
    }
    res.json(pokemon);
}   catch(error){
    return res.status(400).json({
        "message" : "format invalide"
    })};
}

exports.deletePokemon = async (req,res) =>{
    try{
    const pokemon = await Pokemon.findByIdAndDelete(req.params.id);
    if(!pokemon){
        res.status(400).json({
            "message": "pokemon not found"
        });
        }
    res.json({message: 'Pokemon Deleted'});
    }
    catch(error){
        return res.status(400).json({
        message: "Not Valid Id"
    })
}
}
exports.putPokemon = async (req,res) =>{
    try{
        const pokemon = await Pokemon.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if(!pokemon){
           return  res.status(404).json({"message": "pokemon doesn't exist"});
        }
        res.json(pokemon);
    }
    catch(error){
        res.status(400).json({
            "error": "invalid data provided"
        })
    }
    
}

