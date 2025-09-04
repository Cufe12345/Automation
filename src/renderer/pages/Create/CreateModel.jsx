import { Button } from "@mui/material";
import { useState, useEffect } from "react";
import classes from "./CreateModel.module.css";
import CreateModelForm from "./forms/CreateModelForm";
import { useNavigate } from "react-router-dom";
const CreateModel = ({setCreateModelEnabled}) => {
    const [confirmDisabled, setConfirmDisabled] = useState(true);
    const navigate = useNavigate();
    const [modelData, setModelData] = useState({});
    const [currentModelData, setCurrentModelData] = useState({});

    useEffect(() =>{
        loadModelData();
    },[])
    function onCancel(){
        setCreateModelEnabled(false);
    }

    async function loadModelData(){
        var data = await window.Bridge.loadModelData();
        setModelData( data );
    }
    function createModelData(name,modelPath,weightsPath, inputType, returns){
        const data = {
            modelName: name,
            modelPath: modelPath,
            weightsPath: weightsPath,
            inputType: inputType,
            return: returns
        }
        setCurrentModelData(data);
    }
    function saveModelData(){
        let key = (new Date()).getTime();
        let temp = modelData;
        temp[key] = currentModelData;
        console.log(modelData);
        window.Bridge.saveModelData(temp);
        setCreateModelEnabled(false);
    }
    return(
        <div className={classes.container}>
            <h1>Create Model</h1>
            <CreateModelForm setConfirmDisabled={setConfirmDisabled} createModelData={createModelData}/>
            <div className={classes.buttonContainer}>
                <Button className={classes.button} onClick={onCancel}>Cancel</Button>
                <Button className={classes.button} 
                disabled={confirmDisabled}
                sx={{
                        "&.Mui-disabled": {
                            background: "#3A5B30 !important",
                            color: "#c0c0c0"
                        }   
                    }}
                onClick={saveModelData}>Create</Button>
            </div>
        </div>
    )
}
export default CreateModel;