const { getWelcomeData } = require("../models/homeModel");

const getHome = (req, res) => {
  const data = getWelcomeData();
  res.status(200).json(data);
};

module.exports = {
  getHome,
};
