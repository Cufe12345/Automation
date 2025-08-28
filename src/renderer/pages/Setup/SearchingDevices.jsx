import { useState, useEffect } from "react";
import classes from "./SearchingDevices.module.css";
import { Button } from "@mui/material";
const Setup = ({OnPrevious,setCameras}) => {
    
    const [loadingText, setLoadingText] = useState(".");

    async function getCameras(){
        const devices = await navigator.mediaDevices.enumerateDevices();
        const cameras = devices.filter(device => device.kind === 'videoinput');

        await new Promise(resolve => setTimeout(resolve, 5000));
        
        setCameras(cameras);
    }

    useEffect(() => {
        console.log("CALLED");
        const interval = setInterval(() => {
            setLoadingText(prev => (prev.length < 5 ? prev + "." : "."));
        }, 800);
        getCameras();
        return () => clearInterval(interval); // cleanup
    }, []);

    return(
        <div className={classes.container}>
            <p className={classes.text}>Search for camera's please wait
            </p>
            <p className={classes.loadingText}>Searching{loadingText}</p>
            <Button variant="contained" className={classes.button} onClick={OnPrevious}>Back</Button>
        </div>
    )
}
export default Setup;