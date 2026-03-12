import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './css/index.css'
import FlowerApp from './flower-ecom/flower-app.jsx'
import FashionApp from './fashion-ecom/fashion-app.jsx'
import {BrowserRouter} from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/*<FlowerApp />*/}
    <BrowserRouter>
      <FashionApp/>
    </BrowserRouter>
  </StrictMode>
)
