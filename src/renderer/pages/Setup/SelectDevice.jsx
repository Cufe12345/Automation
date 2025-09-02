import { useEffect, useState, useRef } from "react";
import classes from "./SelectDevice.module.css";
import { Select, InputLabel, MenuItem, FormControl, Button } from "@mui/material";
const SelectDevice = ({cameras, setStep, OnNext}) => {
    const [cameraIndex, setCameraIndex] = useState(-1);
    const [cameraStream, setCameraStream] = useState();
    const [confirmDisabled, setConfirmDisabled] = useState(true);
    const videoRef = useRef();

    useEffect(() => {
        if(cameras[cameraIndex] ){
            startCamera()
        }
    },[cameraIndex])

    useEffect(() => {
        if(videoRef.current && cameraStream){
            setConfirmDisabled(false);
            videoRef.current.srcObject = cameraStream;
        }

        return () =>{
            setConfirmDisabled(true);
            stopCamera();
        };
    },[cameraStream])


    function cameraChanged(event){
        stopCamera(cameraIndex);
        setConfirmDisabled(true);
        setCameraIndex(event.target.value);
    }

    async function startCamera(){

        try{
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { deviceId: { exact: cameras[cameraIndex].deviceId}},
                audio: true
            });
            setCameraStream(stream);
        } catch(err) {
            console.error("Error accessing camera: ",err);
        }
    }
    async function stopCamera(){
        if (cameraStream) {
            cameraStream.getTracks().forEach(track => track.stop());
            setCameraStream(null);
        }
    }

    async function OnConfirm(){
        window.Bridge.saveData(cameras[cameraIndex].label, cameras[cameraIndex].deviceId);
        // const loaded = await window.Bridge.loadData();
        // console.log("Loaded: ", loaded);
        // OnNext();
    }

    return(
        <div className={classes.container}>
            <p className={classes.text}>Select the camera you want to use below</p>

            <FormControl variant="filled" sx={{ m: 1, minWidth: 120 }}>
                <InputLabel className={classes.selectLabel} id="camera-select-label">Camera</InputLabel>
                <Select 
                    labelId="camera-select-label"
                    value={cameraIndex}
                    onChange={cameraChanged}
                    label="Camera"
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
                    {cameras.map((camera,index) => (
                        <MenuItem className={classes.menuItem} key={camera.deviceId} value={index}>{camera.label}</MenuItem>
                    ))}
                </Select>
            </FormControl>
            <div className={classes.videoContainer}>
                {cameraIndex === -1 || !cameraStream ? (
                    <p className={classes.videoText}>Please Select A Camera Above to view camera preview</p>
                ) : (
                <video className={classes.video} ref={videoRef} width="auto" height="auto" autoPlay playsInline/>
                )}
            </div>
            <div className={classes.buttonContainer}>
                <Button variant="contained" className={classes.button} onClick={()=>{ setStep(0) }}>Back</Button>
                <Button 
                    variant="contained" 
                    className={classes.button}
                    onClick={OnConfirm} 
                    disabled={confirmDisabled}
                    sx={{
                        "&.Mui-disabled": {
                            background: "#3A5B30 !important",
                            color: "#c0c0c0"
                        }   
                    }}
                >
                    Confirm
                </Button>
            </div>
        </div>
    );
}
export default SelectDevice;