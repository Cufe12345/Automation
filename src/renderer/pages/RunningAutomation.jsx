import { useLocation, useNavigate } from "react-router-dom";
import classes from "./RunningAutomation.module.css";
import { Button } from "@mui/material";
import { useEffect, useState, useRef } from "react";
const RunningAutomation = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const [status,setStatus] = useState("Starting");
    const [exitDisabled,setExitDisabled] = useState(true);
    const [showTerminal,setShowTerminal] = useState(true);
    const [showLiveInput,setShowLiveInput] = useState(false);
    const [terminalContent,setTerminalContent] = useState([]);
    const [cursor,setCursor] = useState("|");

    const [cameraStream, setCameraStream] = useState();
    const videoRef = useRef();
    const canvasRef = useRef();
    const [cameraData,setCameraData] = useState(null);
    const [automation,setAutomation] = useState(null);

    const [previousImage,setPreviousImage] = useState(null);
    const [imageQueue,setImageQueue] = useState([]);
    // const [listening,setListening] = useState(false);
    const listening = useRef(false);
    const captureInterval = useRef(null);
    useEffect(() =>{
        console.log("Something");
    },[videoRef])

    useEffect(() => {
        if(videoRef.current && cameraStream){
            videoRef.current.srcObject = cameraStream;
        }
    },[cameraStream])

    useEffect(() =>{
        const interval = setInterval(() => {
            setCursor(prev => (prev == "|" ? "‎ " : "|"));
        }, 800);

        if(!listening.current){
            listening.current = true;
            setupPythonListener();
        }
        setAutomation(location.state);
        loadCameraInfo();
        return () => {clearInterval(interval); stopCamera(); if(captureInterval.current != null){clearInterval(captureInterval.current)}}; // cleanup
    },[])

    useEffect(() => {
        if(automation){
            startAutomation();
        }
    },[automation])




    function startAutomation(){
        window.Bridge.startAutomation(automation);
    }

    function setupPythonListener(){
        window.Bridge.onPythonData((msg) => {
            if(msg == "Loaded model Successfully"){
                //should add enums for messages probs
                startCaptureImage();
            }
            setTerminalContent((prev) => [...prev,{time:getCurrentTimestamp(),message:msg}]);
        })
    }
    async function loadCameraInfo(){
        let camera = await window.Bridge.loadData();
        setCameraData(camera);
    }

    function outputOnClick(){
        setShowTerminal(!showTerminal);
    }

    function inputOnClick(){
        if(!showLiveInput){
            startCamera();
        }
        else{
            // stopCamera();
        }
        setShowLiveInput(!showLiveInput);

    }

    function exit(){
        navigate("/ready");
    }

    function getCurrentTimestamp(){
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        return `${hours}:${minutes}:${seconds}`;
    }
    
    async function startCamera(){

        try{
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { deviceId: { exact: cameraData.cameraDeviceId}},
                audio: true
            });
            setCameraStream(stream);
        } catch(err) {
            setStatus("Failed");
            setTerminalContent((prev) => [...prev,{time:getCurrentTimestamp(),message:"Error Accessing Camera"}]);
            setExitDisabled(false);
            console.error("Error accessing camera: ",err);
        }
    }
    async function stopCamera(){
        console.log("STOPPING");
        if (cameraStream) {
            cameraStream.getTracks().forEach(track => track.stop());
            setCameraStream(null);
        }
    }
    function startCaptureImage(){
        setTerminalContent((prev) => [...prev,{time:getCurrentTimestamp(),message:"Starting to capture image"}]);
        captureInterval.current = setInterval(() => {
            captureImage();
        }, 500);
    }
    function captureImage(){
        const video = videoRef.current;
        const canvas = canvasRef.current;
        console.log("Can",canvas)
        if(!video || !canvas){
            setStatus("Error");
            setExitDisabled(false);
            setTerminalContent((prev) => [...prev,{time:getCurrentTimestamp(),message:"Failed to capture image"}]);
        }
        const context = canvas.getContext("2d");
        canvas.width =video.videoWidth;
        canvas.height = video.videoHeight;

        context.drawImage(video, 0, 0, canvas.width,canvas.height);
        if(previousImage == null){
            console.log("Initial image added",previousImage);
            setPreviousImage(context.getImageData(0,0, canvas.width, canvas.height).data);
            setImageQueue((prev) => [...prev,canvas.toDataURL("image.png")]);
        }
        else{
            let diff = imageDifference(previousImage,context.getImageData(0,0, canvas.width, canvas.height).data);
            console.log("Dif:",diff);
            if(diff > 500000){
                console.log("New image added");
                setImageQueue((prev) => [...prev,canvas.toDataURL("image.png")]);
            }
        }
    }

    function imageDifference(previous,current){
        let diff = 0;
        for(let i = 0; i < current.length; i+=4){
            diff += Math.abs(current[i] - previous[i]);
            diff += Math.abs(current[i+1] - previous[i+1]);
            diff += Math.abs(current[i+2] - previous[i+2]);
        }
        return diff;
    }
    
    
    return(
        <div className={classes.container}>
            <h1>automationData.automationName</h1>
            <p>Status: {status}</p>
            <div className={classes.buttonContainer}>
                <Button variant="contained" className={classes.button} onClick={outputOnClick}>{!showTerminal ? ("Show Output"): ("Hide Output")}</Button>
                {showTerminal ? (<div className={classes.terminalCard}>
                    {terminalContent.map((line,index) => (
                        <p className={classes.terminalContent} key={index} >[{line.time}]: {line.message}</p>))}
                    <p className={classes.terminalContent} >{cursor}</p>
                </div>) :
                
                (null)}
                <canvas ref={canvasRef} style={{display:"none"}}/>
                <Button variant="contained" className={classes.button} onClick={inputOnClick}>{!showLiveInput ? ("Show Live Input") : ("Hide Live Input")}</Button>
                {showLiveInput ? (<div className={classes.videoContainer}>
                                
                                <video className={classes.video} ref={videoRef} width="auto" height="auto" autoPlay playsInline/>
                                
                            </div>) :
                    (null)
                }

                <div className={classes.controlButtonsContainer}>
                    <Button variant="contained" className={classes.button} disabled={exitDisabled} onClick={exit}
                    sx={{
                            "&.Mui-disabled": {
                                    background: "#3A5B30 !important",
                                    color: "#c0c0c0"
                            }   
                        }} >Exit</Button>
                    <Button variant="contained" className={classes.button} >Stop Automation</Button>
                </div>
            </div>
        </div>
    )
}
export default RunningAutomation;