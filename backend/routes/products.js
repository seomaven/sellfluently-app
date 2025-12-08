const express = require('express');
const Product = require('../models/productModel');

const router = express.Router();

// GET all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({}).sort({createdAt: -1});
    res.status(200).json(products);
  } catch (error) {
    res.status(400).json({error: error.message});
  }
});

// POST a new product
router.post('/', async (req, res) => {
  const { title, price, description, stock } = req.body;

  try {
    const product = await Product.create({title, price, description, stock});
    res.status(200).json(product);
  } catch (error) {
    res.status(400).json({error: error.message});
  }
});

module.exports = router;