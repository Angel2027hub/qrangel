const generateBtn = document.getElementById("generate-btn");
const qrTextInput = document.getElementById("qr-text");
const qrCodeContainer = document.getElementById("qr-code");

let qrcode = null;

generateBtn.addEventListener("click", () => {
    const text = qrTextInput.value.trim();
    if (text) {
        if (qrcode) {
            qrcode.clear();
            qrcode.makeCode(text);
        } else {
            qrcode = new QRCode(qrCodeContainer, {
                text: text,
                width: 128,
                height: 128,
            });
        }
    }
});