<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ZHOU - Generador de imágenes horizontales - #ElFinde</title>
    <link rel="stylesheet" href="style.css">
    <link rel="icon" type="image/png" href="favicon.png">
    <link href="https://fonts.googleapis.com/css2?family=Cousine:wght@400;700&display=swap" rel="stylesheet">
</head>
<body>
    <header><h1>ZHOU</h1></header>
    <main>
        <section id="controls">
            <div class="control-group">
                <label>1. Foto de Portada:</label>
                <input type="file" id="userImageFile" accept="image/*">
            </div>
            <div class="control-group">
                <label>2. Rango de Fechas:</label>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                    <div>
                        <small>Inicio:</small>
                        <input type="date" id="startDate">
                    </div>
                    <div>
                        <small>Fin:</small>
                        <input type="date" id="endDate">
                    </div>
                </div>
            </div>
            <div class="control-group" style="display: flex; gap: 10px;">
                <button id="generateBtn" style="flex: 2;">Generar Portada</button>
                <button id="shuffleBtn" style="flex: 1; background: #555;">🔀 Otro Estilo</button>
            </div>
        </section>
        <section id="preview-area"><div id="canvasContainer"></div></section>
    </main>
    <script src="script.js"></script>
</body>
</html>