const photography1 = [
    "Alvord (2).jpg",
    "Alvord (4).jpg",
    "Beach.jpg",
    "bluepool (1).jpg",
    "gullet (3).jpg",
    "jan25PS (2).jpg",
    "jan25PS (32).jpg",
    "July26 (9).jpg",
    "July26 (23).jpg",
    "July26 (33).jpg",
    "june25 (36).jpg",
    "Minne26.jpg",
    "oct25 fm test (16).jpg",
    "Octoba26 (5).jpg",
    "Octoba26 (16).jpg",
    "Octoba26 (19).jpg",
    "Octoba26 (29).jpg",
    "point shooooot (5).jpg",
    "point shooooot (10).jpg",
    "Sept25 (19).jpg",
    "Sept25 (71).jpg",
    "Alvord.jpg"
];

const photography2 = [
    "Beachy (43).jpg",
    "Oregon (41).jpg",
    "Oregon (43).jpg",
    "Oregon (46).jpg",
    "Alvord (16).jpg",
    "Alvord (17).jpg",
    "Aug2025 (26).jpg",
    "Beach (9).jpg",
    "Bert-Duh (16).jpg",
    "ITALYCOAST (9).jpg",
    "jan24 (11).jpg",
    "jan24 (20).jpg",
    "jan24 (24).jpg",
    "jan24 (27).jpg",
    "jan24 (30).jpg",
    "jan24 (31).jpg",
    "Joshua (3).jpg",
    "Joshua (7).jpg",
    "Joshua.jpg",
    "July26 (2).jpg",
    "July26 (35).jpg",
    "june25 (54).jpg",
    "Lucksroll (10).jpg",
    "Lucksroll (37).jpg",
    "moreEurope (36).jpg",
    "moreEurope (37).jpg",
    "oct25 fm test.jpg",
    "Octoba26 (10).jpg",
    "Octoba26 (12).jpg",
    "Octoba26 (21).jpg",
    "Octoba26 (26).jpg",
    "P.S.septemba (9).jpg",
    "P.S.septemba (11).jpg",
    "roadtreep (4).jpg",
    "roadtreep (24).jpg",
    "Sept25 (29).jpg"
];

const imgLayer1 = document.getElementById("layer1");
const imgLayer2 = document.getElementById("layer2");
const exposureContainer = document.querySelector(".exposure-container");
const savedPhotos = [];
const savedPhotosList = document.getElementById("saved-photos-list");
const savedPhotosEmpty = document.getElementById("saved-photos-empty");
const savedPhotosStatus = document.getElementById("saved-photos-status");

document.getElementById("btn-layer1").addEventListener("click", () => {
    imgLayer1.src = getRandomImage(photography1);
});

document.getElementById("btn-layer2").addEventListener("click", () => {
    imgLayer2.src = getRandomImage(photography2);
});

document.getElementById("btn-save-photo").addEventListener("click", saveCurrentPhoto);
document.getElementById("btn-clear-photos").addEventListener("click", clearSavedPhotos);

imgLayer1.src = getRandomImage(photography1);
imgLayer2.src = getRandomImage(photography2);

function getRandomImage(imageArray) {
    const randomIndex = Math.floor(Math.random() * imageArray.length);
    return imageArray[randomIndex];
}

function saveCurrentPhoto() {
    const frame = exposureContainer.getBoundingClientRect();
    savedPhotos.push({
        subject: imgLayer1.getAttribute("src"),
        contrast: imgLayer2.getAttribute("src"),
        frameWidth: frame.width,
        frameHeight: frame.height
    });
    displaySavedPhotos();
    savedPhotosStatus.textContent = `Photo ${savedPhotos.length} added to saved photos.`;
}

function displaySavedPhotos() {
    savedPhotosList.querySelectorAll(".saved-photo").forEach((photo) => photo.remove());
    savedPhotosEmpty.hidden = savedPhotos.length > 0;

    savedPhotos.forEach((photo, index) => {
        const savedPhoto = document.createElement("div");
        savedPhoto.className = "saved-photo";
        savedPhoto.setAttribute("aria-label", `Saved photo ${index + 1}`);

        const images = document.createElement("div");
        images.className = "saved-photo-images";
        images.style.aspectRatio = `${photo.frameWidth} / ${photo.frameHeight}`;

        const subjectImage = document.createElement("img");
        subjectImage.src = photo.subject;
        subjectImage.alt = "Saved subject layer";

        const contrastImage = document.createElement("img");
        contrastImage.src = photo.contrast;
        contrastImage.alt = "Saved contrast layer";

        images.appendChild(subjectImage);
        images.appendChild(contrastImage);
        savedPhoto.appendChild(images);
        savedPhotosList.appendChild(savedPhoto);
    });
}

function clearSavedPhotos() {
    savedPhotos.length = 0;
    displaySavedPhotos();
    savedPhotosStatus.textContent = "Saved photos cleared.";
}

function updateFrameOrientation() {
    const bothLandscape = [imgLayer1, imgLayer2].every(
        (image) => image.complete && image.naturalWidth > image.naturalHeight
    );
    exposureContainer.classList.toggle("landscape", bothLandscape);
}

[imgLayer1, imgLayer2].forEach((image) => {
    image.addEventListener("load", updateFrameOrientation);
    image.addEventListener("error", updateFrameOrientation);
});