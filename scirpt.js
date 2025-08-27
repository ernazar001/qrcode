document.getElementById("generateBtn").addEventListener("click", generateQR);

function generateQR() {
  let qrContainer = document.getElementById("qrcode");
  qrContainer.innerHTML = ""; // Eski QRni tozalash
  let text = document.getElementById("text").value;
  if (text.trim() !== "") {
    new QRCode(qrContainer, {
      text: text,
      width: 200,
      height: 200,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });
  } else {
    alert("Iltimos, matn yoki link kiriting!");
  }
}
