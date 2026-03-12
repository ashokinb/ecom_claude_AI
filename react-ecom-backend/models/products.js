const mongoose = require("mongoose")
const mongoose_schema = mongoose.Schema

const product_schema = new mongoose_schema(
    {
        imgsrc:String,
        product_name:String,
        product_price:Number,
        is_stock_available:Boolean,
        quantity:Number
    }
)

const product_schema_model = mongoose.model("products", product_schema)

module.exports = product_schema_model