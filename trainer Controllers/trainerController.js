const Trainer = require("../models/Trainer.js");
const Pokemon = require("../models/masterPokedex.js");
exports.getTrainerById = async (req,res) => {
    try{
    const trainer = await Trainer.findById(req,res);
    if(!trainer){
        return res.status(404).json({"error": "trainer does not exist"});
    }
    res.json(trainer);
}
    catch(error){
        return res.status(400).json({"error": "id invalide"})
}
}
exports.postTrainer = async (req,res) =>{
    try{
    const trainer = await Trainer.create(req.body);
    res.json(trainer);
}catch(error){
    return res.status(400).json({"error": "format invalide"});
};
}
exports.postTrainerlog = async (req,res) => {
    try{const trainer = await Trainer.create(req.body);
    if(!trainer){
        return res.status(404).json({
            "error": "trainer does not exist"
        });
    }
    res.json(trainer);
}
    catch(error){
        return res.status(400).json({
        "message": "format invalide"
    });
}
}
exports.deleteTrainer = async (req,res) =>{
    try{
    const trainer = await Trainer.findByIdAndDelete(req.params.id);
    if(!trainer){
        res.status(404).json({
            "error": "user not found"
        });
    }
    res.json({message: 'Trainer Deleted'});
}
    catch(error){
        return res.status(400).json({
            "error" : "id format invalid"
        });
}
}
exports.putTrainer = async (req,res) =>{
    try{
    const trainer = await Trainer.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
);
    if(!trainer){
        return res.status(404).json({
            "error" : "trainer does not exist"
        });
    }
    res.json(trainer);
}catch(error){
    return res.status(400).json({
        "error": "format invalide"
    });
}
}
