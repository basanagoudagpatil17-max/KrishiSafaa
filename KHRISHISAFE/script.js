
function scanImage() {
    let file = document.getElementById("image").files[0];

    if (!file) {
        alert("Please upload a pesticide image.");
        return;
    }

    document.getElementById("scanResult").innerText =
        "Image uploaded: " + file.name +
        ". OCR integration is needed to read the label.";
}

function checkApproval() {
    let pesticide =
        document.getElementById("pesticide").value;

    let crop =
        document.getElementById("crop").value;

    if (!pesticide || !crop) {
        alert("Please enter both details.");
        return;
    }

    document.getElementById("approvalResult").innerText =
        "Entered pesticide: " + pesticide +
        " | Crop: " + crop +
        ". Connect an official approval database to verify.";
}

function calculateHarvest() {
    let date = document.getElementById("date").value;
    let phi = document.getElementById("phi").value;

    if (!date || phi === "" ||
        !Number.isInteger(Number(phi)) || Number(phi) < 0) {
        alert("Enter a valid date and PHI.");
        return;
    }

    let harvestDate = new Date(date + "T12:00:00");

    harvestDate.setDate(
        harvestDate.getDate() + Number(phi)
    );

    document.getElementById("harvestResult").innerText =
        "Earliest calculated harvest date: " +
        harvestDate.toLocaleDateString("en-IN") +
        ". Follow the product label and applicable safety instructions.";
}

function startVoice() {
    let Speech =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!Speech) {
        alert("Speech recognition is not supported in this browser.");
        return;
    }

    let recognition = new Speech();

    recognition.lang = "en-IN";

    recognition.onresult = function(event) {
        document.getElementById("voiceResult").innerText =
            "You said: " + event.results[0][0].transcript;
    };

    recognition.start();
}

document.getElementById("search").addEventListener(
    "input", function() {

        let value = this.value.toLowerCase();

        document.querySelectorAll(".card").forEach(card => {
            card.style.display =
                card.innerText.toLowerCase().includes(value)
                ? "" : "none";
        });
    }
);
