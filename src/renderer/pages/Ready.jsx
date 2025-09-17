import { useEffect, useState } from "react";
import classes from "./Ready.module.css";
import { Select, InputLabel, MenuItem, FormControl, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Ready = () => {
    const [automations,setAutomations] = useState([]);
    const [automationIndex, setAutomationIndex] = useState(-1);
    const [startDisabled, setStartDisabled] = useState(true);
    const [loadedAutomations, setLoadedAutomations] = useState({});

    const navigate = useNavigate();

    useEffect(()=>{
        LoadAutomations();
    },[])

    useEffect(() => {
        updateAutomations();
    },[loadedAutomations])

    useEffect(() =>{
        updateDisabled();
    },[automations,automationIndex])

    function updateAutomations(){
        let keys = Object.keys(loadedAutomations);
        let tempArray = [];
        keys.forEach((key) =>{
            let temp = loadedAutomations[key];
            temp["id"] = key;
            tempArray.push(temp);
        })
        console.log("AUTO FOUND",tempArray);
        setAutomations(tempArray);
    }

    function automationChanged(event){
        setAutomationIndex(event.target.value);
    }

    function updateDisabled(){
        if(automations[automationIndex] != null && automations[automationIndex].id != null){
            setStartDisabled(false);
            return;
        }
        setStartDisabled(true);
    }

    async function LoadAutomations(){
        const data = await window.Bridge.loadAutomationData();
        if(data == -1){
            console.log("Failed to load data");
            return;
        }
        console.log(data);
        setLoadedAutomations(data);
    }

    function startAutomation () {
        navigate("/runningAutomation", {state: automations[automationIndex] });    
    }

    function OnExit(){
        navigate("/");
    }

    function OnCreate(){
        navigate("/createAutomation");
    }

    return(
        <div className={classes.container}>
            <FormControl variant="filled" sx={{ m: 1, minWidth: 120 }}>
                <InputLabel className={classes.selectLabel} id="automation-select-label">Automation</InputLabel>
                <Select 
                    labelId="automation-select-label"
                    value={automationIndex}
                    onChange={automationChanged}
                    label="Automation"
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
                    <MenuItem className={classes.menuItem} value={-1}>None</MenuItem>
                    {automations.map((automation,index) => (
                        <MenuItem className={classes.menuItem} key={index} value={index}>{automation.automationName}</MenuItem>
                    ))}
                </Select>
            </FormControl>
            <div className={classes.buttonContainer}>
                <div className={classes.controlButtonsContainer}>
                    <Button variant="contained" className={classes.button}
                        disabled={startDisabled}
                        onClick={startAutomation}
                        sx={{
                        "&.Mui-disabled": {
                            background: "#3A5B30 !important",
                            color: "#c0c0c0"
                            }   
                        }}
                    >Start Automation</Button>
                    <Button variant="contained" className={classes.button} onClick={OnCreate} >Create Automation</Button>
                    <Button variant="contained" className={classes.button} >Setup New Camera</Button>
                </div>
                <Button variant="contained" className={classes.button} onClick={OnExit}>Exit</Button>
            </div>
        </div>
    )
}
export default Ready;