// Pocket Broadcast Studio
console.log("Welcome to Pocket Broadcast Studio!");

// Studio camera selection
const cameraButtons = document.querySelectorAll("#studio button");
const preview = document.querySelector(".preview");

cameraButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    preview.textContent = "CAMERA " + (index + 1) + " SELECTED";
  });
});

// Studio status
console.log("Broadcast system is in standby mode.");
