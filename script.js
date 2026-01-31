/**
 * Generador Horizontal Pro - #ElFinde
 * Imagen al 60% | Sistema de Patrones Equitativo (15 tipos) | Cobertura Total de Fondo
 */

const userImageFileInput = document.getElementById('userImageFile');
const startDateInput = document.getElementById('startDate');
const endDateInput = document.getElementById('endDate');
const generateBtn = document.getElementById('generateBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const canvasContainer = document.getElementById('canvasContainer');

let userImgData = null;
let colorPalette = [];
let currentComboIndex = 0;
let patternSeed = 0;

const meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

userImageFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => { 
        userImgData = event.target.result; 
        generatePortada(true); 
    };
    reader.readAsDataURL(file);
});

generateBtn.addEventListener('click', () => generatePortada(true));

shuffleBtn.addEventListener('click', () => {
    if (!colorPalette.length) return;
    currentComboIndex++;
    patternSeed = (patternSeed + Math.floor(Math.random() * 13) + 1) % 15; 
    generatePortada(false);
});

function formatDay(day) {
    return day === 1 ? "1°" : day;
}

function getFormattedDate() {
    if (!startDateInput.value || !endDateInput.value) return ["PRÓXIMO FIN DE SEMANA"];
    const start = new Date(startDateInput.value + "T00:00:00");
    const end = new Date(endDateInput.value + "T00:00:00");
    const d1 = formatDay(start.getDate());
    const m1 = meses[start.getMonth()];
    const d2 = formatDay(end.getDate());
    const m2 = meses[end.getMonth()];
    const y2 = end.getFullYear();
    let line1, line2, line3 = "de " + y2;
    if (start.getMonth() === end.getMonth()) {
        line1 = `del ${d1} al ${d2}`;
        line2 = `de ${m1}`;
    } else {
        line1 = `del ${d1} de ${m1}`;
        line2 = `al ${d2} de ${m2}`;
    }
    return [line1, line2, line3];
}

async function generatePortada(extractNew = true) {
    if (!userImgData) return;
    const canvas = document.createElement('canvas');
    canvas.width = 1920; canvas.height = 1080;
    const ctx = canvas.getContext('2d');
    const img = await loadImage(userImgData);

    if (extractNew) {
        colorPalette = extractColorPalette(img);
        currentComboIndex = 0;
        patternSeed = Math.floor(Math.random() * 15);
    }

    const combo = colorPalette[currentComboIndex % colorPalette.length];
    const accentColor = combo.accent;
    const bgColor = combo.bg;

    drawBackgroundWithPattern(ctx, canvas.width, canvas.height, bgColor, patternSeed);

    const imgW = 1152; const imgH = 1080;
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, imgW, imgH); ctx.clip();
    const imgAspect = img.width / img.height;
    const targetAspect = imgW / imgH;
    let dW, dH, dX, dY;
    if (imgAspect > targetAspect) { dH = imgH; dW = imgH * imgAspect; dX = (imgW - dW) / 2; dY = 0; }
    else { dW = imgW; dH = imgW / imgAspect; dX = 0; dY = (imgH - dH) / 2; }
    ctx.drawImage(img, dX, dY, dW, dH);
    ctx.restore();

    const startX = 1230;
    ctx.textAlign = 'left';
    ctx.fillStyle = accentColor;
    ctx.font = 'bold 120px Cousine';
    ctx.fillText('Agenda', startX, 420);
    ctx.fillText('#ElFinde', startX, 540);

    ctx.fillStyle = isColorDark(bgColor) ? "#ffffff" : "#000000";
    ctx.font = '45px Cousine';
    const lines = getFormattedDate();
    let currentY = 670;
    lines.forEach(line => {
        ctx.fillText(line.toUpperCase(), startX, currentY);
        currentY += 60;
    });

    canvasContainer.innerHTML = '';
    canvasContainer.appendChild(canvas);
}

/**
 * Motor de Patrones Corregido - Cobertura Total y Formas Optimizadas
 */
function drawBackgroundWithPattern(ctx, width, height, color, seed) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, width, height);
    const hsl = rgbToHsl(...hexToRgb(color));
    const patternColor = hslToHex(hsl.h, hsl.s, hsl.l > 0.5 ? hsl.l - 0.15 : hsl.l + 0.15);
    
    ctx.save();
    ctx.strokeStyle = patternColor; 
    ctx.fillStyle = patternColor; 
    ctx.globalAlpha = 0.3; 
    ctx.lineWidth = 2;

    const spacing = 70; 
    const type = seed % 15;
    
    ctx.beginPath();
    // Usamos márgenes negativos (-spacing) para asegurar cobertura en bordes
    switch(type) {
        case 0: // Horizontales
            for(let i=0; i<=height; i+=40) { ctx.moveTo(0, i); ctx.lineTo(width, i); } break;
        case 1: // Verticales
            for(let i=0; i<=width; i+=40) { ctx.moveTo(i, 0); ctx.lineTo(i, height); } break;
        case 2: // Cuadrícula
            for(let x=0; x<=width; x+=spacing) { ctx.moveTo(x,0); ctx.lineTo(x,height); }
            for(let y=0; y<=height; y+=spacing) { ctx.moveTo(0,y); ctx.lineTo(width,y); } break;
        case 3: // Puntos (Dots) - Rellenado corregido
            for(let x=0; x<=width + spacing; x+=spacing) { 
                for(let y=0; y<=height + spacing; y+=spacing) { 
                    ctx.moveTo(x + 4, y); ctx.arc(x, y, 4, 0, Math.PI*2); 
                } 
            }
            ctx.fill(); break;
        case 4: // Diagonales (/)
            for(let i=-height; i<=width; i+=60) { ctx.moveTo(i, 0); ctx.lineTo(i+height, height); } break;
        case 5: // Diagonales invertidas (\)
            for(let i=0; i<=width+height; i+=60) { ctx.moveTo(i, 0); ctx.lineTo(i-height, height); } break;
        case 6: // Zig Zag
            for(let y=0; y<=height; y+=spacing) { 
                ctx.moveTo(0, y); 
                for(let x=0; x<=width; x+=40) { ctx.lineTo(x+20, y+20); ctx.lineTo(x+40, y); } 
            } break;
        case 7: // Cruces (+)
            for(let x=0; x<=width; x+=spacing) { 
                for(let y=0; y<=height; y+=spacing) { 
                    ctx.moveTo(x-10,y); ctx.lineTo(x+10,y); ctx.moveTo(x,y-10); ctx.lineTo(x,y+10); 
                } 
            } break;
        case 8: // Rombos
            for(let x=0; x<=width; x+=spacing) { 
                for(let y=0; y<=height; y+=spacing) { 
                    ctx.moveTo(x, y-15); ctx.lineTo(x+15, y); ctx.lineTo(x, y+15); ctx.lineTo(x-15, y); ctx.closePath(); 
                } 
            } break;
        case 9: // Círculos abiertos - Corregido para evitar trazos extraños
            for(let x=0; x<=width + spacing; x+=spacing*2) { 
                for(let y=0; y<=height + spacing; y+=spacing*2) { 
                    ctx.moveTo(x + 20, y); ctx.arc(x, y, 20, 0, Math.PI*2); 
                } 
            } break;
        case 10: // Triángulos - Corregido cobertura
            for(let x=0; x<=width + spacing; x+=spacing) { 
                for(let y=0; y<=height + spacing; y+=spacing) { 
                    ctx.moveTo(x, y); ctx.lineTo(x+12, y+24); ctx.lineTo(x-12, y+24); ctx.closePath(); 
                } 
            }
            ctx.fill(); break;
        case 11: // Ondas
            for(let y=0; y<=height; y+=spacing) { 
                ctx.moveTo(0, y); 
                for(let x=0; x<=width; x+=10) { ctx.lineTo(x, y + Math.sin(x*0.04)*15); } 
            } break;
        case 12: // Cuadraditos rellenos
            for(let x=0; x<=width; x+=spacing) { 
                for(let y=0; y<=height; y+=spacing) { ctx.rect(x, y, 10, 10); } 
            }
            ctx.fill(); break;
        case 13: // Escamas
            for(let x=0; x<=width + spacing; x+=spacing) { 
                for(let y=0; y<=height + spacing; y+=spacing) { 
                    ctx.moveTo(x+25,y); ctx.arc(x, y, 25, 0, Math.PI); 
                } 
            } break;
        case 14: // Líneas cortas
            for(let i=0; i<600; i++) { 
                let rx = (i * 29) % width, ry = (i * 37) % height;
                ctx.moveTo(rx, ry); ctx.lineTo(rx+15, ry+15); 
            } break;
    }
    ctx.stroke(); ctx.restore();
}

function extractColorPalette(img) {
    const c = document.createElement('canvas'); const x = c.getContext('2d');
    c.width = 20; c.height = 20; x.drawImage(img, 0, 0, 20, 20);
    const data = x.getImageData(0, 0, 20, 20).data;
    const combos = [];
    for (let i = 0; i < data.length; i += 16) { 
        const hsl = rgbToHsl(data[i], data[i+1], data[i+2]);
        if (hsl.s < 0.1) continue;
        combos.push({ accent: hslToHex(hsl.h, Math.max(hsl.s, 0.7), 0.4), bg: hslToHex(hsl.h, hsl.s * 0.2, 0.97) });
        combos.push({ accent: hslToHex(hsl.h, hsl.s * 0.4, 0.9), bg: hslToHex(hsl.h, Math.max(hsl.s, 0.6), 0.12) });
    }
    return combos.sort(() => Math.random() - 0.5);
}

function hexToRgb(hex) { return [parseInt(hex.slice(1,3),16), parseInt(hex.slice(3,5),16), parseInt(hex.slice(5,7),16)]; }
function loadImage(url) { return new Promise(res => { const i = new Image(); i.onload = () => res(i); i.src = url; }); }
function isColorDark(hex) { const rgb = hexToRgb(hex); return (0.2126*rgb[0] + 0.7152*rgb[1] + 0.0722*rgb[2]) < 128; }
function rgbToHsl(r, g, b) { r /= 255; g /= 255; b /= 255; const max = Math.max(r, g, b), min = Math.min(r, g, b); let h, s, l = (max + min) / 2; if (max === min) h = s = 0; else { const d = max - min; s = l > 0.5 ? d / (2 - max - min) : d / (max + min); if (max === r) h = (g - b) / d + (g < b ? 6 : 0); else if (max === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; h /= 6; } return { h, s, l }; }
function hslToHex(h, s, l) { const f = (p, q, t) => { if (t < 0) t += 1; if (t > 1) t -= 1; if (t < 1/6) return p + (q - p) * 6 * t; if (t < 1/2) return q; if (t < 2/3) return p + (q - p) * (2/3 - t) * 6; return p; }; const q = l < 0.5 ? l * (1 + s) : l + s - l * s; const p = 2 * l - q; const r = f(p, q, h + 1/3), g = f(p, q, h), b = f(p, q, h - 1/3); const toHex = x => Math.round(x * 255).toString(16).padStart(2, '0'); return `#${toHex(r)}${toHex(g)}${toHex(b)}`; }