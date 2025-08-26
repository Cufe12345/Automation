import React, { useState } from "react";
import classes from './Setup.module.css';
import { FaCog } from "react-icons/fa";
import SearchingDevices from "./SearchingDevices";
import StartingPage from "./StartingPage";
import { useNavigate } from "react-router-dom";
const Setup = () => {
    const [step,setStep] = useState(0);
    const navigate = useNavigate();

    function OnNext(){
        setStep(step+1);
    }

    function OnPrevious(){
        setStep(step-1);
    }

    function OnExit(){
        console.log("Called")
        navigate("/");
    }
    return(
        <div className={classes.container}>
            <div className={classes.titleContainer}>
                <h1 className={classes.title}>Setup</h1>
                <FaCog className={classes.icon} />
            </div>
            {step === 0 ? (
                <StartingPage OnNext={OnNext} OnExit={OnExit}/>
            ) : (null)}
            {step === 1 ? (<SearchingDevices OnPrevious={OnPrevious} />) : (null) }
        </div>
    )
}
export default Setup;