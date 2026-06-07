const express = require("express");
const router = express.Router();
const { getParty } = require("/trainers/:id/party","../Party Slot/SlotControllers");
const { deleteParty } = require("/trainers/:id/party/:slotId","../Party Slot/SlotControllers");
const {patchParty} = require("/trainers/:id/party/:slotId","../Party Slot/SlotControllers");
const {postParty} = require("/trainers/:id/party","../Party Slot/SlotControllers");
router.get("/", getParty );
router.post("/", postParty);
router.patch("/", patchParty);
router.delete("/", deleteParty);

module.exports = router;