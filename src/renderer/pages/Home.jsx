import React from "react";
import {Button} from "@mui/material"
import classes from './Home.module.css';
import { useNavigate } from "react-router-dom";
const Home = () => {

    const navigate = useNavigate();

    async function OnStart(){
        //in future check if first time otherwise dont go to setup
        const loaded = await window.Bridge.loadData();
        if(loaded.cameraLabel != null || loaded.cameraDeviceId){
            navigate("/ready");
        }
        else{
            navigate("/setup");
        }
    }
    function OnExit(){
        console.log("Clicked exit");
    }
    return(
        <div className={classes.test}>
            <h1>Automation</h1>
            <Button variant="contained" className={classes.button} onClick={OnStart}>Start</Button>
            <Button variant="contained" className={classes.button} onClick={OnExit}>Exit</Button>
        </div>
    )
}
export default Home;