const express = require("express");
const bcrypt = require("bcryptjs");

const User = require("../models/User");

const router = express.Router();


// ===============================
// REGISTER
// ===============================

router.post("/register", async (req, res) => {

  try {

    const {
      name,
      email,
      password
    } = req.body;


    if (!name || !email || !password) {

      return res.status(400).json({
        message: "All fields are required"
      });

    }


    const existingUser =
      await User.findOne({
        email: email.toLowerCase()
      });


    if (existingUser) {

      return res.status(400).json({
        message: "Account already exists"
      });

    }


    const hashedPassword =
      await bcrypt.hash(password, 10);


    const user = new User({

      name,

      email:
        email.toLowerCase(),

      password:
        hashedPassword

    });


    const savedUser =
      await user.save();


    res.status(201).json({

      message:
        "Account created successfully",

      user: {

        id: savedUser._id,

        name: savedUser.name,

        email: savedUser.email

      }

    });


  } catch (error) {

    res.status(500).json({

      message:
        "Registration failed",

      error:
        error.message

    });

  }

});


// ===============================
// LOGIN
// ===============================

router.post("/login", async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;


    if (!email || !password) {

      return res.status(400).json({

        message:
          "Email and password are required"

      });

    }


    const user =
      await User.findOne({

        email:
          email.toLowerCase()

      });


    if (!user) {

      return res.status(401).json({

        message:
          "Invalid username or password"

      });

    }


    const passwordMatch =
      await bcrypt.compare(
        password,
        user.password
      );


    if (!passwordMatch) {

      return res.status(401).json({

        message:
          "Invalid username or password"

      });

    }


    res.status(200).json({

      message:
        "Login successful",

      user: {

        id: user._id,

        name: user.name,

        email: user.email

      }

    });


  } catch (error) {

    res.status(500).json({

      message:
        "Login failed",

      error:
        error.message

    });

  }

});


module.exports = router;