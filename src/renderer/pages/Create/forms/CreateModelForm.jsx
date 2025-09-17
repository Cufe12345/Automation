import { TextField,Select,MenuItem,FormControl,InputLabel,IconButton } from "@mui/material";
import { styled} from "@mui/material/styles";
import classes from "./CreateModelForm.module.css"
import { useEffect, useState } from "react";
import { FaFileUpload } from "react-icons/fa";
import DeleteIcon from '@mui/icons-material/Delete';

const CustomTextField = styled(TextField)({
  "& .MuiOutlinedInput-root": {
    "&.Mui-focused fieldset": {
      borderColor: "green",
    },
  },
  "& .MuiInputLabel-root": {
    color: "black",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "black",
  },
});

const CreateModelForm = ({setConfirmDisabled,createModelData}) => {

    const [name,setName] = useState("");
    const [modelPath,setModelPath] = useState("");
    const [weightsPath,setWeightsPath] = useState("");

    const [inputTypes,setInputTypes] = useState(["Image","Audio"]);
    const [inputTypeValue,setInputTypeValue] = useState("");
    const [returns,setReturns] = useState([]);

    useEffect(() => {
        var result = updateConfirmStatus(name,modelPath,weightsPath,inputTypeValue,returns)
        if(result){
            createModelData(name,modelPath,weightsPath,inputTypeValue,returns);
        }
    },[name,modelPath,weightsPath,inputTypeValue,returns])


    function onInputTypeChange(event){
        setInputTypeValue(event.target.value);
    }

    function addReturn(){
        var newReturns = [...returns, {return:"",action:""}];
        setReturns(newReturns)
    }

    function checkReturnsAreValid(tempReturns){
        var result = true;
        if(tempReturns.length == 0){
            return false;
        }
        tempReturns.forEach(returnValue => {
            if(returnValue.return == "" || returnValue.action == ""){
                result = false;
            }    
        });

        return result;
    }

    function updateConfirmStatus(tempName, tempModelPath, tempWeightsPath, tempInputTypeValue, tempReturns ){
      if( tempName != "" && tempModelPath != "" && tempWeightsPath != "" &&
          tempInputTypeValue != "" && checkReturnsAreValid(tempReturns)
      ){
        setConfirmDisabled(false);
        return true;
      }
      else{
        setConfirmDisabled(true);
        return false;
      }
    }

    function deleteReturn(index){
        var temp = [...returns];
        temp.splice(index,1);
        setReturns(temp);
    }

    async function openFileExplorer(modelPath){
        let result = await window.Bridge.openFile(modelPath);
        if(result != null){
            if(modelPath){
                setModelPath(result);
            }
            else{
                setWeightsPath(result);
            }
        }
    }

    function onReturnValueChange(index,value){
        var newReturns = [...returns];
        newReturns[index].return = value;
        setReturns(newReturns);
    }

    function onReturnActionChange(index,value){
        var newReturns = [...returns];
        newReturns[index].action = value;
        setReturns(newReturns);
    }

    function onNameChange(event){
        setName(event.target.value);
    }

    function onModelPathChange(event){
        setModelPath(event.target.value);
    }

    function onWeightPathChange(event){
        setWeightsPath(event.target.value)
    }


    return (
        <div className={classes.container}>
            <CustomTextField value={name} onChange={onNameChange} className={classes.textField} id="filled-basic" label="Model Name" variant="filled" />
            <div className={classes.fieldIconContainer}>
                <CustomTextField  value={modelPath} onChange={onModelPathChange} className={classes.textField} id="filled-basic" label="Model Path" variant="filled" />
                <FaFileUpload className={classes.fileIcon} onClick={() => openFileExplorer(true)}/>
            </div>
            <div className={classes.fieldIconContainer}>
                <CustomTextField value={weightsPath} onChange={onWeightPathChange} className={classes.textField} id="filled-basic" label="Weights Path" variant="filled" />
                <FaFileUpload className={classes.fileIcon} onClick={() => openFileExplorer(false)}/>
            </div>
            <FormControl variant="filled" sx={{ m: 1, minWidth: 120 }}>
                    <InputLabel className={classes.selectLabel} id="input-select-label">Input Type</InputLabel>
                    <Select 
                        labelId="input-select-label"
                        value={inputTypeValue}
                        onChange={onInputTypeChange}
                        label="Model"
                        className={classes.select}
                        MenuProps={{
                            PaperProps: {
                                sx: {
                                bgcolor: '#4EFE1B',
                                color: 'black',
                                '& .MuiMenuItem-root': {
                                    bgcolor: '#4EFE1B',
                                },
                                },
                            },
                        }}
                    >
                        {inputTypes.map((inputType,index) => (
                            <MenuItem className={classes.menuItem} key={index} value={inputType}>{inputType}</MenuItem>
                        ))}
                    </Select>
                </FormControl>
            
            <h2>Returns</h2>
            { returns.map((returnItem,index) => (
                <div className={classes.returnItemContainer} key={index}>
                    <CustomTextField value={returnItem.return} onChange={(event)=>{onReturnValueChange(index,event.target.value)}} className={classes.textField} id="filled-basic" label="Return Value" variant="filled" />
                    <CustomTextField value={returnItem.action} onChange={(event) => {onReturnActionChange(index,event.target.value)}} className={classes.textField} id="filled-basic" label="Action Url" variant="filled" />
                    <IconButton className={classes.deleteIcon} aria-label="delete" onClick={()=>{deleteReturn(index)}}>
                        <DeleteIcon />
                    </IconButton>
                </div>
            )) }
            <IconButton className={classes.iconButton} onClick={addReturn}>
                            +
            </IconButton>
        </div>

    )
}
export default CreateModelForm;