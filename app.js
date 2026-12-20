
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

    if (!to || !from) {
        status.textContent = "Select both formats.";
        return;
    }

    if (from === to) {
        status.textContent = "Choose a different output format.";
        return;
    }

    // Only image conversion is available currently
    if (
        !["jpg", "jpeg", "png"].includes(from) ||
        !["jpg", "jpeg", "png"].includes(to)
    ) {
        status.textContent =
            "This conversion engine is not available yet.";
        return;
    }

    convertBtn.disabled = true;
    status.textContent = "Converting image...";

    try {
        const imageURL = URL.createObjectURL(selectedFile);

        const image = new Image();

        image.onload = () => {
            try {
                const canvas = document.createElement("canvas");

                canvas.width = image.naturalWidth;
                canvas.height = image.naturalHeight;

                const context = canvas.getContext("2d");

                if (!context) {
                    throw new Error("Canvas unavailable.");
                }

                // JPEG does not support transparency
                if (to === "jpg" || to === "jpeg") {
                    context.fillStyle = "#ffffff";
                    context.fillRect(
                        0, 0, canvas.width, canvas.height
                    );
                }

                context.drawImage(image, 0, 0);

                const mimeType =
                    to === "png"
                        ? "image/png"
                        : "image/jpeg";

                canvas.toBlob(blob => {
                    URL.revokeObjectURL(imageURL);

                    if (!blob) {
                        status.textContent =
                            "Image conversion failed.";
                        convertBtn.disabled = false;
                        return;
                    }

                    const extension =
                        to === "jpeg" ? "jpg" : to;

                    const originalName =
                        selectedFile.name.replace(/\.[^.]+$/, "");

                    const convertedURL =
                        URL.createObjectURL(blob);

                    downloadLink.href = convertedURL;
                    downloadLink.download =
                        originalName + "." + extension;

                    downloadLink.hidden = false;

                    status.textContent =
                        "Conversion successful!";

                    convertBtn.disabled = false;

                }, mimeType, 0.92);

            } catch (error) {
                URL.revokeObjectURL(imageURL);
                status.textContent = error.message;
                convertBtn.disabled = false;
            }
        };

        image.onerror = () => {
            URL.revokeObjectURL(imageURL);
            status.textContent = "Unable to read this image.";
            convertBtn.disabled = false;
        };

        image.src = imageURL;

    } catch (error) {
        status.textContent = "Error: " + error.message;
        convertBtn.disabled = false;
    }
});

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
