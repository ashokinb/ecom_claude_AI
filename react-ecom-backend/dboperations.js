const product_schema_model = require("./models/products");
const mongoose = require("mongoose");

async function insertProducts() {

    await mongoose.connect("mongodb://localhost:27017/fashion_db").then(()=>{
      console.log("database connected successfully")
    }).catch(()=>{
      console.log("database connection failed")
    })

     let product1 = {
        imgsrc:"https://img.freepik.com/free-photo/side-view-bouquet-red-color-spray-roses-flowers-with-pink-pink-chrysanthemum-jpg_140725-12106.jpg?semt=ais_hybrid&w=740&q=80",
        product_name:"Rose Bouquet",
        product_price:650,
        is_stock_available: true,
        quantity:10
    }
    await product_schema_model.insertOne(product1)

    {/*await mongoose.disconnect();*/}
}

async function getProducts() {

    await mongoose.connect("mongodb://localhost:27017/fashion_db").then(()=>{
      console.log("database connected successfully")
    }).catch(()=>{
      console.log("database connection failed")
    })

    const collection_results = await product_schema_model.find();
    return collection_results

}

module.exports = getProducts;