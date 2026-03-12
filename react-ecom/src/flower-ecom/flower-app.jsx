import { useState } from 'react'
import '../css/App.css'
import ProductCard from './flower-product-card.jsx'

function FlowerApp() {  

  let [cartValue, setcartValue] = useState(0)

  function IncrmtCart() {
    cartValue += 1
    console.log(cartValue)
    setcartValue(cartValue)
  }

  let flower_product1 = {
    imgsrc:"https://img.freepik.com/free-photo/side-view-bouquet-red-color-spray-roses-flowers-with-pink-pink-chrysanthemum-jpg_140725-12106.jpg?semt=ais_hybrid&w=740&q=80",
    title:"Rose Bouquet",
    price:"₹650.00 INR",
    btn_label:"Add To Cart",
    event_name:IncrmtCart
  }

  let flower_product2 = {
    imgsrc:"https://img.freepik.com/free-photo/elegant-bouquet-pink-purple-flowers-with-decorative-green-leaves_114579-1429.jpg?semt=ais_hybrid&w=740&q=80",
    title:"Beautiful colorful fresh flowers bouquet",
    price:"₹950.00 INR",
    btn_label:"Add To Cart",
    event_name:IncrmtCart
  }

  let list_of_products = [flower_product1, flower_product2]
  return (
    <>
    
    { list_of_products.map((item)=>{
      return <ProductCard 
        prod_imgsrc={item.imgsrc} 
        prod_title={item.title} 
        prod_price={item.price}
        btn_label={item.btn_label}
        event_name={item.event_name}/>
    })
    }
    {/* <ProductCard 
        prod_imgsrc={"https://img.freepik.com/free-photo/side-view-bouquet-red-color-spray-roses-flowers-with-pink-pink-chrysanthemum-jpg_140725-12106.jpg?semt=ais_hybrid&w=740&q=80"} 
        prod_title={"Rose Bouquet"} 
        prod_price={"₹650.00 INR"}
        btn_label={"Add To Cart"}
        event_name={IncrmtCart}/> */}

      
   
  </>
  )
}

export default FlowerApp
