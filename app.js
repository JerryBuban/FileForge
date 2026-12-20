
const fileInput = document.getElementById("fileInput");
const fileName = document.getElementById("fileName");
const inputFormat = document.getElementById("inputFormat");
const outputFormat = document.getElementById("outputFormat");
const convertBtn = document.getElementById("convertBtn");
const status = document.getElementById("status");
const downloadLink = document.getElementById("downloadLink");

let selectedFile = null;

const supportedFormats = [
    "pdf", "jpg", "jpeg", "png",
    "docx", "txt", "xlsx", "csv",
    "pptx", "mp3", "wav", "mp4", "webm"
];

fileInput.addEventListener("change", () => {
    selectedFile = fileInput.files[0];

    if (!selectedFile) return;

    const extension = selectedFile.name
        .split(".")
        .pop()
        .toLowerCase();

    fileName.textContent = selectedFile.name;
    downloadLink.hidden = true;

    if (!supportedFormats.includes(extension)) {
        status.textContent = "Unsupported file format.";
        return;
    }

    inputFormat.value =
        extension === "jpeg" ? "jpg" : extension;

    status.textContent = "File successfully selected.";
});

convertBtn.addEventListener("click", async () => {
    if (!selectedFile) {
        status.textContent = "Please select a file first.";
        return;
    }

    const from = inputFormat.value;
    const to = outputFormat.value;

    if (!to) {
        status.textContent = "Please select an output format.";
        return;
    }

    if (!from) {
        status.textContent = "Please select the input format.";
        return;
    }

    if (from === to) {
        status.textContent = "Choose a different output format.";
        return;
    }

    status.textContent =
        "Conversion engine is not connected yet.";

    console.log("Selected file:", selectedFile.name);
    console.log("Convert from:", from);
    console.log("Convert to:", to);
});
