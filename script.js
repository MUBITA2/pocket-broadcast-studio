
// Pocket Broadcast Studio
console.log("Welcome to Pocket Broadcast Studio!");

// Camera elements
const video = document.getElementById("camera-preview");
const message = document.getElementById("camera-message");
const startButton = document.getElementById("start-camera");
const stopButton = document.getElementById("stop-camera");

let cameraStream = null;

// Start phone camera
startButton.addEventListener("click", async () => {
  try {
    message.textContent = "REQUESTING CAMERA PERMISSION...";

    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: false
    });

    video.srcObject = cameraStream;

    message.textContent = "CAMERA CONNECTED";
    startButton.disabled = true;
    stopButton.disabled = false;

  } catch (error) {
    message.textContent = "CAMERA ERROR: " + error.message;
    console.error("Camera error:", error);
  }
});

// Stop phone camera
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

// Camera selection buttons
const cameraButtons = document.querySelectorAll(
  "#studio button:not(#start-camera):not(#stop-camera)"
);

cameraButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    message.textContent = "CAMERA " + (index + 1) + " SELECTED";
  });
});

// Studio status
console.log("Broadcast system is in standby mode.");
