// ===== https://teachablemachine.withgoogle.com/models/wcrGL0K0U/ =====
const modelURL = "https://teachablemachine.withgoogle.com/models/wcrGL0K0U/model.json";      
const metadataURL = "https://teachablemachine.withgoogle.com/models/wcrGL0K0U/metadata.json"; 

let model, webcam, maxPredictions;

async function init() {
    // Load the model
    model = await tmPose.load(modelURL, metadataURL);
    maxPredictions = model.getTotalClasses();

    // Setup webcam
    const flip = true; // mirror webcam
    webcam = new tmPose.Webcam(400, 300, flip);
    await webcam.setup();
    await webcam.play();
    document.getElementById("webcam-container").appendChild(webcam.canvas);

    // Start prediction loop
    window.requestAnimationFrame(loop);
}

async function loop() {
    webcam.update();
    await predict();
    window.requestAnimationFrame(loop);
}

async function predict() {
    const { pose, posenetOutput } = await model.estimatePose(webcam.canvas);
    const prediction = await model.predict(posenetOutput);

    let highestProb = 0;
    let gesture = "-";

    for (let i = 0; i < prediction.length; i++) {
        if (prediction[i].probability.toFixed(2) > highestProb) {
            highestProb = prediction[i].probability.toFixed(2);
            gesture = prediction[i].className;
        }
    }

    document.getElementById("gesture").innerText = gesture;

    // Speak automatically if not Nothing
    if (gesture !== "-" && gesture !== "Nothing") {
        const utter = new SpeechSynthesisUtterance(gesture);
        speechSynthesis.speak(utter);
    }
}

// Text-to-speech button
const speakBtn = document.getElementById('speakBtn');
speakBtn.addEventListener('click', function() {
    const text = document.getElementById('textInput').value;
    if (!text) return;
    const utter = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utter);
});

// Start the app
init();