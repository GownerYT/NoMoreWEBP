function Header(){
    const header = document.createElement("div");
    const h1 = document.createElement("h1")
    const h4 = document.createElement("h4");

    h1.innerText = "NoMoreWEBP";
    h1.id = "title";

    h4.innerText = "Online WEBP to PNG converter";
    h4.id = "sub-title";

    header.append(h1, h4);
    header.id = "header";


    return header;
}

function Body() {
    const body = document.createElement("div");

    // Input para seleccionar archivos
    const input = document.createElement("input");
    input.type = "file";
    input.id = "choose-file-button";
    input.accept = "image/webp";

    // Botón para seleccionar archivo
    const chooseButton = document.createElement("button");
    chooseButton.innerText = "Choose WEBP file";
    chooseButton.id = "choose-button";

    // Botón para descargar PNG
    const downloadButton = document.createElement("button");
    downloadButton.innerText = "Download PNG";
    downloadButton.id = "download-button";
    downloadButton.disabled = true;

    // Texto para mostrar el archivo seleccionado
    const fileName = document.createElement("p");
    fileName.id = "file-name";
    fileName.innerText = "No file selected";

    // Abrir el selector de archivos
    chooseButton.onclick = () => {
        input.click();
    };

    // Cuando el usuario selecciona un archivo
    input.onchange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (file.type !== "image/webp") {
            alert("Please select a WEBP image.");
            return;
        }

        fileName.innerText = file.name;

        // Habilitar descarga
        downloadButton.disabled = false;

        // Convertir imagen
        convertToPNG(file, downloadButton);
    };

    body.id = "buttons-div";

    body.append(
        input,
        chooseButton,
        fileName,
        downloadButton
    );

    return body;
}

// Convertir WEBP a PNG
function convertToPNG(file, downloadButton) {
    const img = new Image();

    const imageURL = URL.createObjectURL(file);

    img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        canvas.width = img.width;
        canvas.height = img.height;

        ctx.drawImage(img, 0, 0);

        // Convertir canvas a PNG
        canvas.toBlob((blob) => {
            if (!blob) {
                alert("Error converting image.");
                return;
            }

            // Crear URL del PNG
            const pngURL = URL.createObjectURL(blob);

            // Configurar botón de descarga
            downloadButton.onclick = () => {
                const link = document.createElement("a");

                link.href = pngURL;
                link.download = file.name.replace(/\.webp$/i, ".png");

                link.click();
            };

            URL.revokeObjectURL(imageURL);

        }, "image/png");
    };

    img.onerror = () => {
        alert("Could not load the WEBP image.");
        URL.revokeObjectURL(imageURL);
    };

    img.src = imageURL;
}


function main(){
    const app = document.getElementById("app");
    const header = Header();
    const body = Body();


    app.append(header, body);
}

main();