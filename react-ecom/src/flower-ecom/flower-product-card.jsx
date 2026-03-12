import productImage from '../assets/react.svg'
import ButtonCustom from './Button'
import '../css/flower-product-card.css'
import styled from 'styled-components'
import {Button, IconButton} from '@mui/material'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';


function ProductCard({prod_imgsrc, prod_title, prod_price, btn_label, event_name}){

    let StyledButton = styled.button`
                        color: #4d07e6ff;
                        `

    let LabelTxt = styled.label`
                     font-family: Arial, sans-serif;
                     font-size: 16px;
                     color: #4d07e6ff;
                     margin-bottom: 5px;
                     display: block; 
                    `
    return (
        <>
        
        <div class="productcard_div">
            <img src={prod_imgsrc}></img>                        
            <div style={{textAlign:"left"}}>        
            <h3>{prod_title}</h3>  
            <LabelTxt>{prod_price}</LabelTxt>              
            {/* <ButtonCustom btnLabel = {btn_label} clickEvent = { event_name }/>   */}
            <Button variant="outlined" color="info" onClick={ event_name }>{btn_label}</Button>
            <IconButton color="primary" aria-label="add to shopping cart">
                <AddShoppingCartIcon onClick={ event_name }/>
            </IconButton>          
            </div>            
        </div>         
        </>
    )
}

export default ProductCard