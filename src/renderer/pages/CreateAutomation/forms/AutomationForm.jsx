import classes from "./AutomationForm.module.css";
import { TextField, Button,IconButton, FormControl,Select,MenuItem, InputLabel } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import { styled} from "@mui/material/styles";
import { useState } from "react";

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
const AutomationForm = () => {
    const[models,setModels] = useState([]);
    const [loadedModels,setLoadedModels] = useState([{name:"None"},{name:"Fake Model1"},{name:"Fake model 2"}]);

    function addModel(){
        setModels([...models,loadedModels[0]])
    }

    function deleteModel(index){
      console.log("Index: ",index)
      var temp = [...models];
      console.log("TEMP: ",temp);
      temp.splice(index,1);
      setModels(temp);
    }

    function modelChanged(modelIndex,value){
      var temp = [...models];
      temp[modelIndex] = value;
      setModels(temp);
    }

    return(
        <div className={classes.container}>
            <CustomTextField className={classes.textField} id="filled-basic" label="Automation Name" variant="filled" />
            <h2>Models</h2>
            {models.map((model,index) =>(
              <div className={classes.modelContainer}>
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