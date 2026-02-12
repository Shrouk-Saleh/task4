const Product =require("../models/Product");
const express = require("express");
const router = express.Router();

router.post("/",async(req,res)=>{
    try{

    const {name,category,price}=req.body;
    if(!name||!category){
       return res.status(400).json({
        success: false,
        message: "Name or category is required"
      })
    }
      const product = await Product.create({
      name,
      category,
      price
      })
      res.status(201).json({
         msg:"product is created",
         data: product
      })
    
    }
 catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
})
router.get("/", async (req, res) => {
  try {
    const product = await Product.find(req.query);

    res.json({
      success: true,
      count: product.length,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "product not found"
      });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});
module.exports = router;