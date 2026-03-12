import { useEffect, useState } from "react"
import styled from "styled-components"
import ProductCard from "./product-card"

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px;
  padding: 24px;
  background: #f4f4f8;
  min-height: 100vh;
`

const SectionHeader = styled.div`
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 8px;
  border-bottom: 2px solid #e0e0e0;

  h2 {
    margin: 0;
    font-size: 22px;
    font-weight: 700;
    color: #1a1a2e;
  }

  span {
    font-size: 14px;
    color: #666;
  }
`

function Products() {
      
      let [product_list, setproducts] = useState([])

      let [cartValue, setcartValue] = useState(0)
    
      function IncrmtCart() {
        cartValue += 1
        console.log(cartValue)
        setcartValue(cartValue)
      }      
      
      async function retrieveproducts() {
        
        let url = "http://localhost:3000/productlist";
        const res = await fetch(url);
        const data = await res.json();
        setproducts(data);
    }

    /*let product1 = {
        imgsrc:"https://img.freepik.com/free-photo/side-view-bouquet-red-color-spray-roses-flowers-with-pink-pink-chrysanthemum-jpg_140725-12106.jpg?semt=ais_hybrid&w=740&q=80",
        title:"Rose Bouquet",
        price:"₹650.00 INR",
        btn_label:"Add To Cart",
        event_name:IncrmtCart
    }
    let product2 = {
        imgsrc:"https://img.freepik.com/free-photo/side-view-bouquet-red-color-spray-roses-flowers-with-pink-pink-chrysanthemum-jpg_140725-12106.jpg?semt=ais_hybrid&w=740&q=80",
        title:"Rose Bouquet",
        price:"₹650.00 INR",
        btn_label:"Add To Cart",
        event_name:IncrmtCart
    }
    let product3 = {
        imgsrc:"https://img.freepik.com/free-photo/side-view-bouquet-red-color-spray-roses-flowers-with-pink-pink-chrysanthemum-jpg_140725-12106.jpg?semt=ais_hybrid&w=740&q=80",
        title:"Rose Bouquet",
        price:"₹650.00 INR",
        btn_label:"Add To Cart",
        event_name:IncrmtCart
    }*/

   // let product_list = [product1, product2, product3]

     useEffect(() => {
        retrieveproducts();
     }, []);

    return (
        <ProductGrid>
            <SectionHeader>
                <h2>Our Products</h2>
                <span>{product_list.length} items</span>
            </SectionHeader>
            {
                product_list.map((item, index)=>(
                    <ProductCard
                        key={index}
                        prod_imgsrc={item.imgsrc}
                        prod_title={item.title}
                        prod_price={item.price}
                        btn_label={item.btn_label}
                        event_name={item.event_name}
                    />
                ))
            }
        </ProductGrid>
    )
}

export default Products;