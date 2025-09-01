import classes from "./AutomationForm.module.css";
import { TextField, Button,IconButton, FormControl,Select,MenuItem, InputLabel } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import { styled} from "@mui/material/styles";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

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
const AutomationForm = ({setConfirmDisabled,setCreateModelEnabled}) => {
    const[models,setModels] = useState([]);
    const [loadedModels,setLoadedModels] = useState([{name:"Fake Model1"},{name:"Fake model 2"}]);
    const [automationName, setAutomationName] = useState("");

    function onCreateNewModel(){
      setCreateModelEnabled(true);
    }
    function addModel(){
        var newModels = [...models, ""];
        setModels(newModels)
        updateConfirmStatus(newModels,automationName);
    }

    function modelsAreAllValid(newModels){
      var outcome = true;
      if(newModels.length == 0){
        return false;
      }
      newModels.forEach(model => {
        if(model == ""){
          outcome = false;
          return;
        }
      });
      return outcome;
    }
    function deleteModel(index){
      var temp = [...models];
      temp.splice(index,1);
      setModels(temp);
      updateConfirmStatus(temp,automationName);
    }

    function updateConfirmStatus(tempModels,name){
      if( name != "" && modelsAreAllValid(tempModels)){
        setConfirmDisabled(false);
      }
      else{
        setConfirmDisabled(true);
      }
    }
    function modelChanged(modelIndex,value){
      var temp = [...models];
      temp[modelIndex] = value;
      setModels(temp);
      updateConfirmStatus(temp,automationName);
    }

    function fieldChanged(event){
      setAutomationName(event.target.value);
      updateConfirmStatus(models,event.target.value);
    }



    return(
        <div className={classes.container}>
            <CustomTextField onChange={fieldChanged} className={classes.textField} id="filled-basic" label="Automation Name" variant="filled" />
            <div className={classes.modelTitleContainer}>
              <h2 className={classes.modelText}>Models</h2>
              <div className={classes.createModelButtonContainer}>
                <Button className={classes.button} onClick={onCreateNewModel}>Create New Model</Button>
              </div>
            </div>
            {models.map((model,index) =>(
              <div className={classes.modelContainer} key={index}>
                <FormControl variant="filled" sx={{ m: 1, minWidth: 120 }}>
                    <InputLabel className={classes.selectLabel} id="model-select-label">Model</InputLabel>
                    <Select 
                        labelId="model-select-label"
                        value={models[index]}
                        onChange={(e) => {modelChanged(index,e.target.value)}}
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
                        {loadedModels.map((loadedModel,indexLoadedModel) => (
                            <MenuItem className={classes.menuItem} key={indexLoadedModel} value={loadedModel}>{loadedModel.name}</MenuItem>
                        ))}
                    </Select>
                </FormControl>
                <IconButton className={classes.deleteIcon} aria-label="delete" onClick={()=>{deleteModel(index)}}>
                  <DeleteIcon />
                </IconButton>
              </div>
            ))}
            <IconButton className={classes.iconButton} onClick={addModel}>
                +
            </IconButton>
        </div>
    )
}
export default AutomationForm;