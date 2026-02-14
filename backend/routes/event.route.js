const express = require("express");
const Event = require("../models/event");
const Registration = require("../models/registration");
const router = express.Router();

router.post("/events", async(req,res)=>{
  const event = await Event.create(req.body);
  res.json(event);
});

router.get("/events", async(req,res)=>{
  const events = await Event.find();
  res.json(events);
});

const mongoose = require("mongoose");

router.post("/register", async(req,res)=>{
  const { userName, event } = req.body;

  if(!mongoose.Types.ObjectId.isValid(event)){
    return res.status(400).json({message:"Invalid Event ID"});
  }

  const reg = await Registration.create({ userName, event });
  res.json(reg);
});


router.get("/my-registrations/:name", async(req,res)=>{
  const data = await Registration.find({userName:req.params.name}).populate("event");
  res.json(data);
});

module.exports = router;
