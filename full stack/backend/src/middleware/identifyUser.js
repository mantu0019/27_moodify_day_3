const jwt = require("jsonwebtoken");
const blackList = require("../models/blackList.model");

async function identifyUser(req, res, next) {
  const token = req.cookies.jwtToken;

  if (!token) {
    return res.status(401).json({
      message: "you have not any token",
    });
  }

  const isTokenBlackList = await blackList.findOne({ token });

  if (isTokenBlackList) {
    return res.status(401).json({
      message: "invalid token",
    });
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_TOKEN);

    req.user = decode;
    next();
  } catch (err) {
    return res.status(401).json({
      message: "you have a wrong token",
    });
  }
}

module.exports = identifyUser;
