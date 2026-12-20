
// Pocket Broadcast Studio
console.log("Welcome to Pocket Broadcast Studio!");

// Camera elements
const video = document.getElementById("camera-preview");
const message = document.getElementById("camera-message");
const startButton = document.getElementById("start-camera");
const stopButton = document.getElementById("stop-camera");

let cameraStream = null;

// Open selected phone camera
async function openCamera(facingMode) {
  try {
    message.textContent = "CONNECTING CAMERA...";

    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      cameraStream = null;
    }

    const newStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: facingMode } },
      audio: false
    });

    cameraStream = newStream;
    video.srcObject = cameraStream;

    message.textContent =
      facingMode === "environment"
        ? "REAR CAMERA CONNECTED"
        : "FRONT CAMERA CONNECTED";

    startButton.disabled = true;
    stopButton.disabled = false;

  } catch (error) {
    message.textContent = "CAMERA ERROR: " + error.message;
    console.error("Camera error:", error);
  }
}

// Start with rear camera
startButton.addEventListener("click", () => {
  openCamera("environment");
});

// Stop camera
stopButton.addEventListener("click", () => {
  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
  }

  video.srcObject = null;
  message.textContent = "CAMERA STANDBY";

  startButton.disabled = false;
  stopButton.disabled = true;
});

// Camera 1: Rear camera
document.querySelectorAll(
  "#studio button:not(#start-camera):not(#stop-camera)"
)[0].addEventListener("click", () => {
  openCamera("environment");
});

// Camera 2: Front camera
document.querySelectorAll(
  "#studio button:not(#start-camera):not(#stop-camera)"
)[1].addEventListener("click", () => {
  openCamera("user");
});

// Camera 3: Reserved for another camera input
document.querySelectorAll(
  "#studio button:not(#start-camera):not(#stop-camera)"
)[2].addEventListener("click", () => {
  message.textContent = "ADDITIONAL CAMERA NOT CONFIGURED";
});

// Studio status
console.log("Broadcast system is in standby mode.");
