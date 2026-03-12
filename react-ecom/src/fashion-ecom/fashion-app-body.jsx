import { Route, Routes } from "react-router-dom"
import HomePage from "./pages/home"
import ContactUsPage from "./pages/contactus"
import AboutUs from "./pages/aboutus"

function FashionBody() {

    return (
        <>
            <Routes>                
                <Route path="/home" element={<HomePage/>}></Route>
                 <Route path="/aboutus" element={<AboutUs/>}></Route>
                <Route path="/contactus" element={<ContactUsPage/>}></Route>
            </Routes>
        </>
    )
}

export default FashionBody