import classes from "./AutomationForm.module.css";
import { TextField, Button,IconButton, FormControl,Select,MenuItem, InputLabel } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import { styled} from "@mui/material/styles";
import { useEffect, useState } from "react";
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
const AutomationForm = ({setConfirmDisabled,setCreateModelEnabled,createAutomationData,currentAutomationData}) => {
    const[models,setModels] = useState([]);
    const [loadedModels,setLoadedModels] = useState([]);
    const [automationName, setAutomationName] = useState("");
    const [loading,setLoading] = useState(true);
    useEffect(() =>{
      loadModels();
      setLoading(true);
    },[])

    useEffect(() =>{
      if(loadedModels.length != 0){
        repopulateForm();
      }
      setLoading(false);
    },[loadedModels])
    
    useEffect(() => {
      if(!loading){
        updateConfirmStatus(automationName,models);
        createAutomationData(automationName,models);
      }
    },[automationName,models])


    function repopulateForm(){
      if(currentAutomationData != {}){
        var mappedModels = [];
        currentAutomationData.models.forEach((model)=>{
          var found = loadedModels.find(item => item.id === model.id);
          if( found != undefined){
            mappedModels.push(found);
          }
          else{
            mappedModels.push('')
          }
        })
        setModels(mappedModels);
        setAutomationName(currentAutomationData.automationName);
      }
    }
    function onCreateNewModel(){
      setCreateModelEnabled(true);
    }
    function addModel(){
        var newModels = [...models, ""];
        setModels(newModels)
    }

    async function loadModels(){
        var modelData = await window.Bridge.loadModelData();
        var keys = Object.keys(modelData);
        var model = [];
        keys.forEach((key) => {
          var temp = modelData[key];
          temp["id"] = key;
          model.push(temp)
        });
        console.log("LOADED MODEL: ",model);
        setLoadedModels(model);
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

    function updateConfirmStatus(name,tempModels){
      if( name != "" && modelsAreAllValid(tempModels)){
        setConfirmDisabled(false);
        return true;
      }
      else{
        setConfirmDisabled(true);
        return false;
      }
    }
    function modelChanged(modelIndex,value){
      var temp = [...models];
      temp[modelIndex] = value;
      setModels(temp);
    }

    function fieldChanged(event){
      setAutomationName(event.target.value);
    }



    return(
        <div className={classes.container}>
            <CustomTextField onChange={fieldChanged} value={automationName} className={classes.textField} id="filled-basic" label="Automation Name" variant="filled" />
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
                            <MenuItem className={classes.menuItem} key={indexLoadedModel} value={loadedModel}>{loadedModel.modelName}</MenuItem>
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