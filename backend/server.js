const express = require("express");
const mongoose = require("mongoose");
const eventRoutes = require("./routes/event.route");
const cors = require("cors");




const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://bl:9TaY5FcYVCDgA8m3@mohit004.9ll51vj.mongodb.net/task-2")
.then(()=>console.log("DB connected"));

app.use("/api", eventRoutes);

app.listen(3000, ()=>console.log("Server running"));
