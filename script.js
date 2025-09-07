// Teachable Machine Pose
const modelURL = "https://teachablemachine.withgoogle.com/models/wcrGL0K0U/model.json";
const metadataURL = "https://teachablemachine.withgoogle.com/models/wcrGL0K0U/metadata.json";

let model, webcam, maxPredictions;

async function init() {
  // Basic capability check
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert("Camera API not available in this browser.");
    return;
  }

  // Load model
  model = await tmPose.load(modelURL, metadataURL);
  maxPredictions = model.getTotalClasses();

  // Setup webcam
  const flip = true;
  webcam = new tmPose.Webcam(400, 300, flip);
  await webcam.setup({ facingMode: "user" }); // prompts for permission
  await webcam.play();

  // Attach canvas
  document.getElementById("webcam-container").innerHTML = "";
  document.getElementById("webcam-container").appendChild(webcam.canvas);

  // Start render loop
  window.requestAnimationFrame(loop);
}

async function loop() {
  webcam.update(); // draw current frame to canvas
  // Optionally run prediction here if needed
  window.requestAnimationFrame(loop);
}

// Start only after a user gesture (more compatible with mobile Safari/Chrome)
document.getElementById("startCamera").addEventListener("click", async () => {
  try {
    await init();
  } catch (err) {
    console.error(err);
    alert("Failed to start camera: " + (err?.message || err));
  }
});
NewJS.