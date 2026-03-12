import FashionBody from "./fashion-app-body"
import FashionFooter from "./fashion-app-footer"
import FashionHeader from "./fashion-app-header"
import FashionAppLogin from "./pages/login-ai"
import LoginPage from "./pages/login"

function FashionApp(){

    return(
        <>
        {/*<LoginPage/>*/}
        {/*<FashionAppLogin/>*/}
        <FashionHeader />
        <FashionBody />
        <FashionFooter />
        </>
    )
}

export default FashionApp