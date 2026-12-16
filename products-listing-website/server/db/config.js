const mongoose = require("mongoose");

mongoose.connect(process.env.DATABASE_URI).then((res) => {
  console.log("Database Connected");
});
