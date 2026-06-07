const express = require("express");
const router = express.Router();
const { putTrainer } = require("../trainer Controllers/trainerController");
const { deleteTrainer } = require("/:id","../trainer Controllers/trainerController");
const {getTrainerById} = require("/:id","../trainer Controllers/trainerController");
const {postTrainer} = require("/pokemon/:id","../trainer Controllers/trainerController");
const {postTrainerlog} = require("/pokemon","../trainer Controllers/trainerController");
const {PutTrainer} = require("/Pokemon/:id","../trainer Controllers/trainerController");
router.post("/", postTrainer );
router.post("/", postTrainerlog);
router.get("/", getTrainerById);
router.put("/", PutTrainer);
router.delete("/", deleteTrainer);

module.exports = router;