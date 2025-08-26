import classes from "./StartingPage.module.css";
import {Button} from "@mui/material"
const StartingPage = ({OnNext,OnExit}) => {
    
    
    return(
        <div className={classes.container}>
            <p className={classes.text}>As this is your first time running the software we need to
                set some things up, Press start to begin and follow the instructions 
            </p>
            <Button variant="contained" className={classes.button} onClick={OnNext}>Start</Button>
            <Button variant="contained" className={classes.button} onClick={OnExit}>Exit</Button>
        </div>
    )
}
export default StartingPage;