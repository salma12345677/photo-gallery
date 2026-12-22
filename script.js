// Runs when the mouse is over an image or when it receives keyboard focus.
function upDate(previewPic) {
  console.log("upDate");
  console.log(previewPic);

  document.getElementById("image").style.backgroundImage =
    "url('" + previewPic.src + "')";

  document.getElementById("image").innerHTML = previewPic.alt;
}

// Runs when the mouse leaves an image or when it loses keyboard focus.
function undo() {
  console.log("undo");

  document.getElementById("image").style.backgroundImage = "none";

  document.getElementById("image").innerHTML =
    "Hover over an image below to display here.";
}
