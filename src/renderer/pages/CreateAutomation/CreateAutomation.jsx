import classes from "./CreateAutomation.module.css";
import AutomationForm from "./forms/AutomationForm";
const CreateAutomation = () => {

    
    return(
        <div className={classes.container}>
            <h1>Create Automation</h1>
            <AutomationForm/>
        </div>
    )
}
export default CreateAutomation;