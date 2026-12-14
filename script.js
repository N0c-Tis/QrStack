
// =====================================
// QrStack - QR Code Generator v1.1
// =====================================

// HTML ELEMENTS

const qrInput = document.getElementById("qrInput");

const qrColor = document.getElementById("qrColor");
const bgColor = document.getElementById("bgColor");
const dotStyle = document.getElementById("dotStyle");

const cornerStyle = document.getElementById("cornerStyle");
const cornerOuterColor = document.getElementById("cornerOuterColor");
const cornerDotStyle = document.getElementById("cornerDotStyle");
const cornerInnerColor = document.getElementById("cornerInnerColor");

const logoInput = document.getElementById("logoInput");
const logoControls = document.getElementById("logoControls");
const logoSize = document.getElementById("logoSize");
const logoSizeValue = document.getElementById("logoSizeValue");
const removeLogoBtn = document.getElementById("removeLogoBtn");

const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");

const qrCanvas = document.getElementById("qrCanvas");
const previewStatus = document.getElementById("previewStatus");


// QR SETTINGS

let qrCode = null;
let logoData = null;

const PREVIEW_SIZE = 280;
const DOWNLOAD_SIZE = 1000;


// =====================================
// QR CONFIGURATION
// =====================================

function getQROptions(size) {

    return {
        width: size,
        height: size,

        type: "canvas",

        data: qrInput.value.trim(),

        margin: 15,

        qrOptions: {
            errorCorrectionLevel: "H"
        },

        dotsOptions: {
            color: qrColor.value,
            type: dotStyle.value
        },

        backgroundOptions: {
            color: bgColor.value
        },

        cornersSquareOptions: {
            color: cornerOuterColor.value,
            type: cornerStyle.value
        },

        cornersDotOptions: {
            color: cornerInnerColor.value,
            type: cornerDotStyle.value
        },

        image: logoData || undefined,

        imageOptions: {
            hideBackgroundDots: true,
            imageSize: Number(logoSize.value) / 100,
            margin: 5,
            crossOrigin: "anonymous"
        }
    };
}


// =====================================
// PREVIEW STATUS
// =====================================

function setPreviewStatus(active) {

    if (active) {
        previewStatus.textContent = "GENERATED";
        previewStatus.classList.add("active");
    } else {
        previewStatus.textContent = "NOT GENERATED";
        previewStatus.classList.remove("active");
    }

}


// =====================================
// CLEAR QR PREVIEW
// =====================================

function clearQRCode() {

    qrCode = null;

    qrCanvas.innerHTML = `
        <div class="placeholder">
            <span>QR</span>
            <p>Your QR code will appear here</p>
        </div>
    `;

    downloadBtn.disabled = true;

    setPreviewStatus(false);

}


// =====================================
// GENERATE QR CODE
// =====================================

function generateQRCode() {

    const content = qrInput.value.trim();

    if (!content) {
        alert("Please enter a URL or text first.");
        return;
    }

    if (typeof QRCodeStyling === "undefined") {
        alert("QR library failed to load. Please check your internet connection.");
        return;
    }

    try {

        qrCode = new QRCodeStyling(
            getQROptions(PREVIEW_SIZE)
        );

        qrCanvas.innerHTML = "";

        qrCode.append(qrCanvas);

        downloadBtn.disabled = false;

        setPreviewStatus(true);

    } catch (error) {

        console.error("QR generation error:", error);

        clearQRCode();

        alert("Unable to generate QR code. Please try again.");

    }

}


// =====================================
// UPDATE EXISTING QR CODE
// =====================================

function updateQRCode() {

    // Do not create a QR automatically.
    if (!qrCode) return;

    // Wait for the Generate button if content is edited.
    if (!qrInput.value.trim()) {
        clearQRCode();
        return;
    }

    qrCode.update(
        getQROptions(PREVIEW_SIZE)
    );

}


// =====================================
// CONTENT INPUT
// =====================================

qrInput.addEventListener("input", function () {

    // Any content change requires manual regeneration.
    clearQRCode();

});


// =====================================
// GENERATE BUTTON
// =====================================

generateBtn.addEventListener("click", generateQRCode);


// =====================================
// LIVE CUSTOMIZATION
// =====================================

qrColor.addEventListener("input", updateQRCode);
bgColor.addEventListener("input", updateQRCode);
dotStyle.addEventListener("change", updateQRCode);

cornerStyle.addEventListener("change", updateQRCode);
cornerOuterColor.addEventListener("input", updateQRCode);

cornerDotStyle.addEventListener("change", updateQRCode);
cornerInnerColor.addEventListener("input", updateQRCode);


// =====================================
// LOGO UPLOAD
// =====================================

logoInput.addEventListener("change", function () {

    const file = logoInput.files[0];

    if (!file) return;

    const allowedTypes = [
        "image/png",
        "image/jpeg",
        "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {

        alert("Please upload a PNG, JPG, or WEBP image.");

        logoInput.value = "";
        return;

    }

    if (file.size > 2 * 1024 * 1024) {

        alert("Image must be 2 MB or smaller.");

        logoInput.value = "";
        return;

    }

    const reader = new FileReader();

    reader.onload = function (event) {

        logoData = event.target.result;

        logoControls.classList.remove("hidden");

        updateQRCode();

    };

    reader.onerror = function () {

        alert("Unable to read the uploaded image.");

        logoInput.value = "";

    };

    reader.readAsDataURL(file);

});


// =====================================
// LOGO SIZE
// =====================================

logoSize.addEventListener("input", function () {

    logoSizeValue.textContent = logoSize.value + "%";

    updateQRCode();

});


// =====================================
// REMOVE LOGO
// =====================================

removeLogoBtn.addEventListener("click", function () {

    logoData = null;

    logoInput.value = "";

    logoControls.classList.add("hidden");

    updateQRCode();

});


// =====================================
// HIGH-QUALITY PNG DOWNLOAD
// =====================================

downloadBtn.addEventListener("click", async function () {

    if (!qrCode) return;

    const content = qrInput.value.trim();

    if (!content) return;

    downloadBtn.disabled = true;
    downloadBtn.textContent = "Preparing PNG...";

    try {

        // Create a separate high-resolution QR.
        const highQualityQR = new QRCodeStyling(
            getQROptions(DOWNLOAD_SIZE)
        );

        await highQualityQR.download({
            name: "QrStack-QRCode",
            extension: "png"
        });

    } catch (error) {

        console.error("Download error:", error);

        alert("Unable to download QR code. Please try again.");

    } finally {

        downloadBtn.disabled = false;
        downloadBtn.textContent = "Download PNG";

    }

});


// =====================================
// INITIAL STATE
// =====================================

clearQRCode();

console.log("QrStack v1.1 initialized successfully!");
