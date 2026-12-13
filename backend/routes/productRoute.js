const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const productSchema = require("../validators/product.validator");

router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Maxsulot topilmadi" });
    }
    res.json(product);
  } catch {
    res.status(400).json({ message: "Noto'g'ri ID" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { error } = productSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    const product = new Product(req.body);
    await product.save();

    res.status(201).json({
      message: "Maxsulot qo'shildi",
      product,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { error } = productSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
   
    const updated = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new: true}
    );

    if(!updated){
        return res.status(404).json({message: "Maxsulot topilmadi"})
    }
    
    res.json({
        message:"Maxsulot Yangilandi",
        updated,
    })

  } 
 catch {
    res.status(400).json({ message: "Noto'g'ri ID" });
  }
});

router.delete("/:id", async (req, res)=>{
    try{
       const deleted = await Product.findByIdAndDelete(req.params.id)
       if(!deleted){
        return res.status(404).json({message:"Maxsulot topilmadi"})
       }
       res.json({
        message:"Maxsulot o'chirildi"
       })
    }
    catch{
      res.status(400).json({ message: "Noto'g'ri ID" });
    }
})

module.exports = router










