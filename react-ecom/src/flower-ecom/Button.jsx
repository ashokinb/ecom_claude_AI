import "../css/Button.css"

function ButtonCustom({ btnLabel, clickEvent }) {
    function handleAddToCartClick() {
        alert("Add To Cart button clicked")
    }
    return <>
        <button id= "flower_web_button" onClick={clickEvent ? clickEvent : handleAddToCartClick}>
            {btnLabel ? btnLabel : "Default"}
        </button>
    </>
}

export function ButtonBlue() {
    return <>
        <button style={{ backgroundColor: "blue", color: "black" }}> blue button </button>
    </>
}

export default ButtonCustom