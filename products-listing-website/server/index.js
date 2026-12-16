require("dotenv").config();
require("./db/config.js");
const express = require("express");
const app = express();
const cors = require("cors");
const User = require("./db/User");
const Product = require("./db/Product");
const Jwt = require("jsonwebtoken");

app.use(express.json());
app.use(cors());

app.post("/register", async (req, res) => {
  //res.send("api in progress...");
  let user = new User(req.body);
  let result = await user.save();
  result = result.toObject();
  delete result.password;

  Jwt.sign(
    { user },
    process.env.SECRET_KEY,
    { expiresIn: "2h" },
    (err, token) => {
      if (err) {
        return res.send({ result: "JWT auth not found" }); // Stops here if there is an error
      }
      res.send({ user, auth: token }); // Only runs when there is NO error
    },
  );
});

app.post("/login", async (req, res) => {
  console.log(req.body);
  if (req.body.password && req.body.email) {
    let user = await User.findOne(req.body).select("-password");
    if (user) {
      Jwt.sign(
        { user },
        process.env.SECRET_KEY,
        { expiresIn: "2h" },
        (err, token) => {
          if (err) {
            return res.send({ result: "JWT auth not found" }); // Stops here if there is an error
          }
          res.send({ user, auth: token }); // Only runs when there is NO error
        },
      );
    } else {
      res.send({ result: "Not Found" });
    }
  } else {
    res.send({ result: "Not Found in Outer" });
  }
});

app.post("/add-product", verifyToken, async (req, res) => {
  console.log(req.body);
  let product = new Product(req.body);
  let result = await product.save();
  res.send(result);
});

app.get("/products", verifyToken, async (req, res) => {
  let products = await Product.find();
  res.send(products);
});

app.delete("/product/:id", verifyToken, async (req, res) => {
  const result = await Product.deleteOne({ _id: req.params.id });
  res.send(result);
});

app.get("/product/:id", verifyToken, async (req, res) => {
  const result = await Product.findOne({ _id: req.params.id });
  if (result) {
    res.send(result);
  } else {
    res.send({ result: "Result not Found" });
  }
});

app.put("/product/:id", verifyToken, async (req, res) => {
  const result = await Product.updateOne(
    { _id: req.params.id },
    { $set: req.body },
  );
  if (result) {
    res.send(result);
  } else {
    res.send({ result: "Result not Found" });
  }
});

app.get("/search/:key", verifyToken, async (req, res) => {
  let result = await Product.find({
    $or: [
      // { name: { $regex: req.params.key } },
      // { price: { $regex: req.params.key } },
      { category: { $regex: req.params.key } },
    ],
  });
  res.send(result);
});

function verifyToken(req, res, next) {
  let token = req.headers["authorization"];
  if (token) {
    token = token.split(" ")[1];
    console.log("middleware called", token);
    Jwt.verify(token, process.env.SECRET_KEY, (err, valid) => {
      if (err) {
        res
          .status(401)
          .send({ result: "Please add provide valid token with header" });
      } else {
        next();
      }
    });
  } else {
    res.status(403).send({ result: "Please add token with header" });
  }
}

app.listen(process.env.PORT, () => {
  console.log("Server Up");
});
