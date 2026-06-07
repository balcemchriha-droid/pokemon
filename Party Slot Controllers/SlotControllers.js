const Trainer = require("../models/Trainer.js");
exports.getParty = async (req,res) => {
    try{
    const trainer = await Trainer.findById(req.params.id);
    if(!trainer){
        return res.status(404).json({"error": "trainer not found"});
    }
    res.json(trainer.party);
}
    catch(error){
        return res.status(400).json({"error": "id invalide"})
}
}
exports.postParty = async (req,res) =>{
    try{
    const trainer = await Trainer.findById(req.params.id);
    if (trainer.party.length >= 6) {
    return res.status(400).json({
        error: "party is full"
    });
    }
    trainer.party.push(req.body);
    await trainer.save();
    res.json(trainer.party);

}catch(error){
    return res.status(400).json({"error": "format invalide"});
};
}
exports.patchParty = async (req,res) => {
    try{
    const trainer = await Trainer.findById(req.params.id);
    if(!trainer){
        return res.status(404).json({
            "error": "party does not exist"
        });
    }
    const slot = trainer.party.id(req.params.slotId);
    if(!slot){
        return res.status(404).json({"message": "party not found"});
    }
    Object.assign(slot, req.body);
    await trainer.save();
    res.json(slot);
}
    catch(error){
        return res.status(400).json({
        "message": "format invalide"
    });
}
}
exports.deleteParty = async (req,res) =>{
    try{
    await trainer.findById(req.params.id);
    if(!trainer.party){
        res.status(404).json({
            "error": "party  not found"
        });
    }
    trainer.party.pull(req.params.slotId);
    res.json({message: 'Party Deleted'});
}
    catch(error){
        return res.status(400).json({
            "error" : "id format invalid"
        });
}
}
