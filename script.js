/* =========================================================
   WikiTales - The Lantern Fox of Willowmere
   JavaScript for Assignment 3: Add JavaScript to Wiki
   Author: Gabriela Hau

   3 event listeners:
     1. "Light the lantern" button  (click)  -> night mode
     2. Gallery pictures            (click)  -> select a picture
     3. Text size slider            (input)  -> resize article text

   CSS alterations (numbered in the comments below):
     #1 add CSS class      body.classList.add("night-mode")
     #2 innerHTML          lantern button text
     #3 change CSS style   lantern button background color
     #4 add CSS class      figure.classList.add("selected")
     #5 innerHTML          gallery caption text
     #6 change CSS style   gallery caption border color
     #7 change CSS style   article font size
     #8 innerHTML          text size label
   ========================================================= */


/* ---------- Event listener 1: light the lantern (night mode) ---------- */

const lanternButton = document.getElementById("lantern-btn");

lanternButton.addEventListener("click", function () {
  if (document.body.classList.contains("night-mode")) {
    // Turn night mode OFF
    document.body.classList.remove("night-mode");
    lanternButton.innerHTML = "&#128367; Light the lantern";
    lanternButton.style.backgroundColor = "#d9692b";
  } else {
    // Turn night mode ON
    document.body.classList.add("night-mode");                  // CSS alteration #1: add CSS class
    lanternButton.innerHTML = "&#9728; Blow out the lantern";   // CSS alteration #2: innerHTML
    lanternButton.style.backgroundColor = "#e8b923";            // CSS alteration #3: change CSS style
  }
});


/* ---------- Event listener 2: click a gallery picture ---------- */

const galleryFigures = document.querySelectorAll(".gallery figure");
const galleryCaption = document.getElementById("gallery-caption");

galleryFigures.forEach(function (figure) {
  figure.addEventListener("click", function () {
    // Remove the highlight from every picture first
    galleryFigures.forEach(function (other) {
      other.classList.remove("selected");
    });

    figure.classList.add("selected");                            // CSS alteration #4: add CSS class

    const title = figure.querySelector("figcaption").textContent;
    const info = figure.getAttribute("data-info");
    galleryCaption.innerHTML =
      "<strong>" + title + ":</strong> " + info;                 // CSS alteration #5: innerHTML

    galleryCaption.style.borderLeftColor = "#d9692b";            // CSS alteration #6: change CSS style
  });
});


/* ---------- Event listener 3: text size slider ---------- */

const sizeSlider = document.getElementById("text-size");
const sizeValue = document.getElementById("size-value");
const article = document.querySelector("article");

sizeSlider.addEventListener("input", function () {
  const size = sizeSlider.value;
  article.style.fontSize = size + "%";                           // CSS alteration #7: change CSS style
  sizeValue.innerHTML = size + "%";                              // CSS alteration #8: innerHTML
});
