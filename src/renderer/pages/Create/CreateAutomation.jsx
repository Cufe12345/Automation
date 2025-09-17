import { Button } from "@mui/material";
import classes from "./CreateAutomation.module.css";
import AutomationForm from "./forms/AutomationForm";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CreateModel from "./CreateModel";
const CreateAutomation = () => {
    const [confirmDisabled, setConfirmDisabled] = useState(true);
    const [createModelEnabled, setCreateModelEnabled] = useState(false);
    const [currentAutomationData, setCurrentAutomationData] = useState({automationName:"",models:[]});
    const [loadedAutomations, setLoadedAutomations] = useState({});
    
    const navigate = useNavigate();
    // add form data here to stop it being wiped

    useEffect(()=>{
        loadAutomationData();
    },[])

    async function loadAutomationData(){
        var data = await window.Bridge.loadAutomationData();
        setLoadedAutomations( data );
    }
    function saveAutomationData(){
        let key = (new Date()).getTime();
        let temp = loadedAutomations;
        temp[key] = currentAutomationData;
        console.log(temp);
        window.Bridge.saveAutomationData(temp);
        navigate("/ready");
    }

    function createAutomationData(name,models){
        console.log("UPDATING");
        let data = {
            automationName: name,
            models: models
        }
        setCurrentAutomationData(data);
    }

    function onCancel(){
        navigate("/ready")
    }

    return(
        <div>
            {!createModelEnabled ? (
                <div className={classes.container}>
                    <h1>Create Automation</h1>
                    <AutomationForm setConfirmDisabled={setConfirmDisabled} setCreateModelEnabled={setCreateModelEnabled} createAutomationData={createAutomationData} currentAutomationData={currentAutomationData}/>
                    <div className={classes.buttonContainer}>
                        <Button className={classes.button} onClick={onCancel}>Cancel</Button>
                        <Button className={classes.button}
                        onClick={saveAutomationData} 
                        disabled={confirmDisabled}
                        sx={{
                                "&.Mui-disabled": {
                                    background: "#3A5B30 !important",
                                    color: "#c0c0c0"
                                }   
                            }}>Create</Button>
                    </div>
                </div>
            ) : (
                <CreateModel setCreateModelEnabled={setCreateModelEnabled}/>
            )
        }
        </div>
    )
}
export default CreateAutomation;