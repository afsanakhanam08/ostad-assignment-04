const News = require("../models/News");

exports.createNews = async (req, res) => {
  const news = await News.create({
    ...req.body,
    author: req.user.id
  });
  res.json(news);
};

exports.getAllNews = async (req, res) => {
  const news = await News.find().populate("author");
  res.json(news);
};

exports.getSingleNews = async (req, res) => {
  const news = await News.findById(req.params.id).populate("author");
  res.json(news);
};

exports.deleteNews = async (req, res) => {
  await News.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};