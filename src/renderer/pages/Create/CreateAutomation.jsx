import { Button } from "@mui/material";
import classes from "./CreateAutomation.module.css";
import AutomationForm from "./forms/AutomationForm";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CreateModel from "./CreateModel";
const CreateAutomation = () => {
    const [confirmDisabled, setConfirmDisabled] = useState(true);
    const [createModelEnabled, setCreateModelEnabled] = useState(false);
    // add form data here to stop it being wiped

    return(
        <div>
            {!createModelEnabled ? (
                <div className={classes.container}>
                    <h1>Create Automation</h1>
                    <AutomationForm setConfirmDisabled={setConfirmDisabled} setCreateModelEnabled={setCreateModelEnabled}/>
                    <div className={classes.buttonContainer}>
                        <Button className={classes.button}>Cancel</Button>
                        <Button className={classes.button} 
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