document.getElementById("btnGenerar").addEventListener("click", function () {

    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let telefono = document.getElementById("telefono").value;
    let correo = document.getElementById("correo").value;

    if (!nombre || !apellido || !telefono || !correo) {
        alert("Todos los campos son obligatorios");
        return;
    }

    // 🔹 Generamos una vCard para guardar contacto automáticamente
    let datosQR =
`BEGIN:VCARD
VERSION:3.0
N:${apellido};${nombre}
FN:${nombre} ${apellido}
TEL;TYPE=CELL:${telefono}
EMAIL:${correo}
END:VCARD`;

    // LIMPIAR QR ANTERIOR
    document.getElementById("qrcode").innerHTML = "";

    // 📌 Generar QR pequeño y centrado
    new QRCode(document.getElementById("qrcode"), {
        text: datosQR,
        width: 150,
        height: 150,
        correctLevel: QRCode.CorrectLevel.H
    });
});
