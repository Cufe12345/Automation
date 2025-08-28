import classes from "./AutomationForm.module.css";
import { TextField, Button,IconButton } from "@mui/material";
import { styled} from "@mui/material/styles";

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
    
    return(
        <div className={classes.container}>
            <CustomTextField className={classes.textField} id="filled-basic" label="Automation Name" variant="filled" />
            <h2>Models</h2>
            <IconButton className={classes.iconButton}>
                +
            </IconButton>
        </div>
    )
}
export default AutomationForm;