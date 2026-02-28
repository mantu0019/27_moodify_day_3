const userModel = require("../models/user.mode");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const blackListing = require("../models/blackList.model");

async function registerController(req, res) {
  const { username, email, password } = req.body;
  const isEmailExist = await userModel.findOne({
    $or: [{ username: username }, { email: email }],
  });

  if (isEmailExist) {
    return res.status(409).json({
      message: "this is username or email already exists",
    });
  }

  const passwordHashConvert = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    username,
    email,
    password: passwordHashConvert,
  });

  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
    },
    process.env.JWT_TOKEN,
    { expiresIn: "3d" },
  );

  res.cookie("jwtToken", token);

  res.status(201).json({
    message: "user register successfully",
    user,
  });
}

async function loginController(req, res) {
  const { username, email, password } = req.body;

  const user = await userModel
    .findOne({
      $or: [{ username: username }, { email: email }],
    })
    .select("+password");

  if (!user) {
    return res.status(404).json({
      message: "you have to register first",
    });
  }

  const passCheck = await bcrypt.compare(password, user.password);

  if (!passCheck) {
    return res.status(401).json({
      message: "password in valid",
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
    },
    process.env.JWT_TOKEN,
    { expiresIn: "3d" },
  );

  res.cookie("jwtToken", token);

  res.status(200).json({
    message: "you are logged In successfully",
  });
}

async function getMeController(req, res) {
  const user = await userModel.findById(req.user.id);
  if (!user) {
    return res.status(401).json({
      message: "something error in indentifyuser",
    });
  }

  res.status(200).json({
    message: "data fatched successfully",
    user,
  });
}

async function logOutController(req, res) {
  try {
    const token = req.cookies?.jwtToken;

    if (!token) {
      return res.status(400).json({
        message: "no token found  for logout",
      });
    }

    res.clearCookie("jwtToken");

    await blackListing.create({
      token,
    });

    res.status(200).json({
      message: "logout successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: "logout failed",
    });
  }
}

module.exports = {
  registerController,
  loginController,
  getMeController,
  logOutController,
};
