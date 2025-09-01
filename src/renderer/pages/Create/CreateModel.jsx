import { Button } from "@mui/material";
import { useState } from "react";
import classes from "./CreateModel.module.css";
import CreateModelForm from "./forms/CreateModelForm";
import { useNavigate } from "react-router-dom";
const CreateModel = ({setCreateModelEnabled}) => {
    const [confirmDisabled, setConfirmDisabled] = useState(true);
    const navigate = useNavigate();

    function onCancel(){
        setCreateModelEnabled(false);
    }
    return(
        <div className={classes.container}>
            <h1>Create Model</h1>
            <CreateModelForm setConfirmDisabled={setConfirmDisabled}/>
            <div className={classes.buttonContainer}>
                <Button className={classes.button} onClick={onCancel}>Cancel</Button>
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
    )
}
export default CreateModel;