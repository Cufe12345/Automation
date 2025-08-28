import React, { useEffect, useState } from "react";
import classes from './Setup.module.css';
import { FaCog } from "react-icons/fa";
import SearchingDevices from "./SearchingDevices";
import StartingPage from "./StartingPage";
import SelectDevice from "./SelectDevice";
import { useNavigate } from "react-router-dom";
const Setup = () => {
    const [step,setStep] = useState(0);
    const navigate = useNavigate();
    const [cameras,setCameras] = useState();

    useEffect(() => {
        if(step === 1){
            setStep(step+1)
        }
    },[cameras]);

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
            {step === 1 ? (<SearchingDevices OnPrevious={OnPrevious} 
                            setCameras={setCameras} />) : (null) }
            {step === 2 ? (<SelectDevice cameras={cameras} setStep={setStep} OnNext={OnNext}/>) : (null) }
        </div>
    )
}
export default Setup;