import cv2
import numpy as np
import imutils
import sys
import os
import tensorflow as tf
import time

def loadModel(modelPath,weightPath):
    try:
        json_file = open(modelPath, "r")
        loaded_model_json = json_file.read()
        json_file.close()
    except:
        output("1")
        return None
    model = None
    try:
        model = tf.keras.models.model_from_json(loaded_model_json)
        model.load_weights(weightPath)
    except:
        output("2")
        return None
    output("3")
    return model

def output(line):
    print(line, flush=True)
def input():
    file = open("./input.txt",'r')
    action = file.readline()
    file.close()
    os.remove("./input.txt")
    return action


def extractPerson(image):
    detector = cv2.dnn.readNetFromCaffe("C:/Users/Callu/Documents/MyDocuments/Personal/AI_Stuff/MobileNetSSD_deploy.prototxt", "C:/Users/Callu/Documents/MyDocuments/Personal/AI_Stuff/MobileNetSSD_deploy.caffemodel")
    CLASSES = ["background", "aeroplane", "bicycle", "bird", "boat",
           "bottle", "bus", "car", "cat", "chair", "cow", "diningtable",
           "dog", "horse", "motorbike", "person", "pottedplant", "sheep",
           "sofa", "train", "tvmonitor"]
    image = imutils.resize(image,300)

    (H, W) = image.shape[:2]

    blob = cv2.dnn.blobFromImage(image, 0.007843, (W, H), 127.5)

    detector.setInput(blob)
    person_detections = detector.forward()

    for i in np.arange(0, person_detections.shape[2]):
        confidence = person_detections[0, 0, i, 2]
        if confidence > 0.5:
            idx = int(person_detections[0, 0, i, 1])
            #print(confidence)
            if CLASSES[idx] != "person":
                continue
                

            person_box = person_detections[0, 0, i, 3:7] * np.array([W, H, W, H])
            (startX, startY, endX, endY) = person_box.astype("int")
            cv2.rectangle(image, (startX, startY), (endX, endY), (0, 0, 255), 2)
            #create image of just the person
            return(image[startY:endY, startX:endX])

def makePrediction():
    image = cv2.imread("./inputImage.jpg")
    image = extractPerson(image)
    if(image is None):
        output("4")
        #cv2.imwrite('outputFail.jpg', image)
        return
    if image.shape[0] < 50 or image.shape[1] < 50:
        output("5")
        #cv2.imwrite('outputFail.jpg', image)
        return
    image = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    image = cv2.resize(image, (50, 50))
    image = image / 255
    image = image.reshape(1, 50, 50, 1)
    prediction = model.predict(image)
    highestClass = -1
    highestConfidence = -1
    for i in range(len(prediction[0])):
        if prediction[0][i] > highestConfidence:
            highestClass = i
            highestConfidence = prediction[0][i]
    # print(highestClass, highestConfidence)
    output("6"+str(highestClass)+","+str(highestConfidence))

print("0", flush=True)
model = None

for line in sys.stdin:
    msg = line.strip()
    if(msg[0] == '0'):
        msg = msg[1:]
        try:
            modelPath, weightPath = msg.split("*")
        except:
            output("7")
            continue
        model = loadModel(modelPath,weightPath)
    elif(msg[0] == '1'):
            if(model == None):
                output("8")
                continue
            makePrediction()
            os.remove("./inputImage.jpg")
    elif(msg[0] == '2'):
        break
        # if(action[0] == '0'):
        #     action = action[1:]
        #     try:
        #         modelPath, weightPath = action.split("*")
        #     except:
        #         continue
        #     model = loadModel(modelPath,weightPath)
        # elif(action[0] == '1'):
        #     makePrediction()
        #     os.remove("./inputImage.jpg")
        # elif(action[0] == '2'):
        #     break
    # time.sleep(1)
