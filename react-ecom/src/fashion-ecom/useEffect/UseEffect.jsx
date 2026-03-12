import { Button } from "@mui/material"
import { useEffect, useState } from "react"

function UseEffect() {

    function handleClick() {
        if (useEffectTest == true)
            setEffectTest(false);
        else
            setEffectTest(true);
    }
    let [useEffectTest, setEffectTest] = useState(false)

    //mounting call
    useEffect(() => {
        console.log("Triggered mount event")
    }, []
    )

    //call when there is an update
    useEffect(() => {
        console.log("Triggered update event, useEffectTest = " + useEffectTest)
    }, [useEffectTest]
    )

    //unmounting call
    useEffect(() => {
        return () => {
            console.log("Triggered unmount event")
        }
    }, []
    )

    return (
        <>
            <Button onClick={handleClick}>Toggle flag using useEffect</Button>
        </>
    )
}

export default UseEffect;