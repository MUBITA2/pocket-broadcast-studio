‎
‎// Pocket Broadcast Studio
‎console.log("Welcome to Pocket Broadcast Studio!");
‎
‎// Camera elements
‎const video = document.getElementById("camera-preview");
‎const message = document.getElementById("camera-message");
‎const startButton = document.getElementById("start-camera");
‎const stopButton = document.getElementById("stop-camera");
‎const camera1Status = document.getElementById("camera-1-status");
‎const activeCamera = document.getElementById("active-camera");
‎const camera2Status = document.getElementById("camera-2-status");
‎let cameraStream = null;
‎
‎// Open selected phone camera
‎async function openCamera(facingMode) {
‎  try {
‎    message.textContent = "CONNECTING CAMERA...";
‎
‎    if (cameraStream) {
‎      cameraStream.getTracks().forEach(track => track.stop());
‎      cameraStream = null;
‎    }
‎video.srcObject = null;
‎camera1Status.textContent = "STANDBY";
‎camera2Status.textContent = "STANDBY";
‎activeCamera.textContent = "Selected input: Connecting...";
‎    const newStream = await navigator.mediaDevices.getUserMedia({
‎      video: { facingMode: { ideal: facingMode } },
‎      audio: false
‎    });
‎
‎    cameraStream = newStream;
‎    video.srcObject = cameraStream;
‎
‎await video.play();
‎
‎camera1Status.textContent =
‎  facingMode === "environment" ?
‎"CONNECTED" : "STANDBY";
‎
‎
‎camera2Status.textContent =
‎  facingMode === "user" ? "CONNECTED" : "STANDBY";
‎    message.textContent =
‎      facingMode === "environment"
‎        ? "REAR CAMERA CONNECTED"
‎        : "FRONT CAMERA CONNECTED";
‎activeCamera.textContent =
‎  facingMode === "environment"
‎    ? "Selected input: Camera 1 (Rear)"
‎    : "Selected input: Camera 2 (Front)";
‎
‎    startButton.disabled = true;
‎    stopButton.disabled = false;
‎
‎    } catch (error) {
‎    if (cameraStream) {
‎      cameraStream.getTracks().forEach(track => track.stop());
‎      cameraStream = null;
‎    }
‎
‎    video.srcObject = null;
‎    message.textContent = "CAMERA ERROR: " + error.message;
‎
‎    camera1Status.textContent = "STANDBY";
‎    camera2Status.textContent = "STANDBY";
‎activeCamera.textContent = "Selected input: None";
‎
‎    startButton.disabled = false;
‎    stopButton.disabled = true;
‎
‎    console.error("Camera error:", error);
‎  }
‎}
‎    
‎// Start with rear camera
‎startButton.addEventListener("click", () => {
‎  openCamera("environment");
‎});
‎
‎// Stop camera
‎stopButton.addEventListener("click", () => {
‎  if (cameraStream) {
‎    cameraStream.getTracks().forEach(track => track.stop());
‎    cameraStream = null;
‎  }
‎
‎
‎
‎  video.srcObject = null;
‎  message.textContent = "CAMERA STANDBY";
‎camera1Status.textContent = "STANDBY";
‎camera2Status.textContent = "STANDBY";
‎activeCamera.textContent = "Selected input: None";
‎  startButton.disabled = false;
‎  stopButton.disabled = true;
‎});
‎
‎// Camera 1: Rear camera
‎document.getElementById("camera-1").addEventListener("click", () => {
‎  openCamera("environment");
‎});
‎
‎// Camera 2: Front camera
‎document.getElementById("camera-2").addEventListener("click", () => {
‎  openCamera("user");
‎});
‎
‎// Camera 3: Reserved for another camera input
‎document.getElementById("camera-3").addEventListener("click", () => {
‎  message.textContent = "ADDITIONAL CAMERA NOT CONFIGURED";
‎});
‎
‎// Studio status
‎console.log("Broadcast system is in standby mode.");
‎
