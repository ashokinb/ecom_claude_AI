import { useState } from 'react'
import reactLogo from '../assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
//import Search from './Search'
import Button, { ButtonBlue } from './learn/Button'

function App() {

  let [cartValue, setcartValue] = useState(0)
  let [wishValue, setwishValue] = useState(0)

  let productList = ["Rose", "Lily", "Mixed Flower", "Gerberas"]

  function IncrmtCart() {
    cartValue += 1
    console.log(cartValue)
    setcartValue(cartValue)
  }

  function DcrmtCart() {
    cartValue -= 1
    console.log(cartValue)
    setcartValue(cartValue)
  }

  function IncrmtWishList() {
    wishValue += 1
    console.log(wishValue)
    setwishValue(wishValue)
  }
  function DcrmtWishList() {
    wishValue -= 1
    console.log(wishValue)
    setwishValue(wishValue)
  }

  return (
    //<Search />  
    <>

      {/* {productList.map((item) => {                 
          return <p> {item} ({ cartValue }) < Button btnLabel = { "+"} clickEvent = { IncrmtCart } />
            <Button btnLabel={"-"} clickEvent={DcrmtCart} />
          </p >
          })
      } */}

<p> Cart List ({ cartValue }) < Button btnLabel = { "+"} clickEvent = { IncrmtCart } />
            <Button btnLabel={"-"} clickEvent={DcrmtCart} />
          </p >
<p>Wish List ({wishValue})  <Button btnLabel={"+"} clickEvent={IncrmtWishList} />
  <Button btnLabel={"-"} clickEvent={DcrmtWishList} />
</p>
{/* <Button btnLabel={"Checkout"} clickEvent= {handleCheckoutClick}/> */ }
  </>
  )


  // return (
  //   <>
  //     <div>
  //       <a href="https://vite.dev" target="_blank">
  //         <img src={viteLogo} className="logo" alt="Vite logo" />
  //       </a>
  //       <a href="https://react.dev" target="_blank">
  //         <img src={reactLogo} className="logo react" alt="React logo" />
  //       </a>
  //     </div>
  //     <h1>Vite + React</h1>
  //     <div className="card">
  //       <button onClick={() => setCount((count) => count + 1)}>
  //         count is {count}
  //       </button>
  //       <p>
  //         Edit <code>src/App.jsx</code> and save to test HMR
  //       </p>
  //     </div>
  //     <p className="read-the-docs">
  //       Click on the Vite and React logos to learn more
  //     </p>      
  //   </>
  // ) 
}

export default App
