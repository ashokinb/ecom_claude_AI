import { Box, Button, Input, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import ReactDOM from "react-dom"
import UseEffect from "../useEffect/UseEffect";
import Products from "./products";

function HomePage() {

    let [showModal, setShowModal] = useState(false)
    let [inputValues, setInputValues] = useState({ num1: 0, num2: 0 })
    let [operator, setOperator] = useState("");
    let [result, setResult] = useState(0)

    const handleButtonClick = () => {
        console.log("Inside handleButtonClick");
        (showModal ? setShowModal(false) : setShowModal(true))
        //return ReactDOM.createPortal(<ShowModalWindow/>,document.getElementById("showPortal"))

    }

    function updateValue(event) {
        if (event.target.id == "number-1") {
            inputValues.num1 = event.target.value;
            setInputValues({ ...inputValues });
            //console.log(event.target.id + " = " + inputValues.num1);
        }
        else {
            inputValues.num2 = event.target.value;
            setInputValues({ ...inputValues });
            //console.log(event.target.id + " = " + inputValues.num2);
        }
        //
    }

    function updateOperator(event) {

        const oprSymbol = event.target.value;
        let opr = "";
       // console.log("Symbol = " + oprSymbol);
        if (oprSymbol != "") {
            if (oprSymbol == "+")
                opr = "add";
            if (oprSymbol == "-")
                opr = "subtract";
            if (oprSymbol == "x" || oprSymbol == "*")
                opr = "multiply";
            if (oprSymbol == "/")
                opr = "divide";
            setOperator(opr);
            //console.log(event.target.id + " = " + operator);
        }
    }

    async function calculate() {
        //console.log("inside calculate...")
        const num1 = inputValues.num1;
        const num2 = inputValues.num2;
        const operation = operator;
        // console.log("operation = " + operation);
        let url = "http://localhost:3000/calculate?a=" + num1 + "&b=" + num2 + "&operation=" + operation;
         console.log ("URL = " + url)
        const res = await fetch(url);

        const data = await res.json();
        //console.log(data);
        setResult(data);

    }
    function DisplayText() {

        return (
            <Typography variant="h1">This is a text displayed in root</Typography>
        )
    }

    function ShowModalWindow() {
        return (
            <Typography variant="h1">This is a modal window</Typography>
            //  <div style={{position:"fixed",top:"20%",left:"40%", transform:"translate(-50%,-50%)"}}>      
            // </div>
        )
    }


    return (
        <>
            This is home page
            {/*<Button onClick={handleButtonClick}>Launch Portal</Button>
            {(showModal ? <ShowModalWindow /> : <DisplayText />)}*/}
            {/*<UseEffect/>*/}
            {/*<Box display={"flex"} flexDirection={"row"} gap={"1%"}>
                <Typography alignContent={"center"}>Number1</Typography>
                <TextField id="number-1" variant="outlined" values={inputValues.num1} onChange={updateValue} />
                <TextField id="operator" label="Enter Operator (+ - x /)" variant="outlined" onChange={updateOperator} />
                <Typography alignContent={"center"}>Number2</Typography>
                <TextField id="number-2" variant="outlined" values={inputValues.num2} onChange={updateValue} />
                <Button onClick={calculate}>Submit</Button>
                <Typography alignContent={"center"}>Result</Typography>
                <TextField id="result" label={result} variant="outlined" />
            </Box>
            */}
            <Box display={"flex"} flexDirection={"column"} gap={"1%"}>
            <Products></Products>
            
            </Box>
            
        </>
    )
}

export default HomePage;