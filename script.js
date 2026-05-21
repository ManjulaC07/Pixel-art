const canvas = document.getElementById('pixelCanvas');
const gridSizeSelect = document.getElementById('gridSize');
const colorPicker = document.getElementById('colorPicker');
const btnDraw = document.getElementById('btnDraw');
const btnErase = document.getElementById('btnErase');
const btnClear = document.getElementById('btnClear');
const btnDownload = document.getElementById('btnDownload');

let currentMode = 'draw';
let isDrawing = false;
const defaultCellColor = 'rgb(23, 24, 39)';

function createGrid(size) {
    canvas.innerHTML = '';
    canvas.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    canvas.style.gridTemplateRows = `repeat(${size}, 1fr)`;

    for (let i = 0; i < size * size; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');

        cell.addEventListener('mousedown', (e) => {
            isDrawing = true;
            colorCell(e.target);
        });
        
        cell.addEventListener('mouseover', (e) => {
            if (isDrawing) colorCell(e.target);
        });

        canvas.appendChild(cell);
    }
}

function colorCell(cell) {
    if (currentMode === 'draw') {
        cell.style.backgroundColor = colorPicker.value;
    } else if (currentMode === 'erase') {
        cell.style.backgroundColor = defaultCellColor; 
    }
}

window.addEventListener('mouseup', () => {
    isDrawing = false;
});

btnDraw.addEventListener('click', () => {
    currentMode = 'draw';
    btnDraw.classList.add('active');
    btnErase.classList.remove('active');
});

btnErase.addEventListener('click', () => {
    currentMode = 'erase';
    btnErase.classList.add('active');
    btnDraw.classList.remove('active');
});

btnClear.addEventListener('click', () => {
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => cell.style.backgroundColor = defaultCellColor);
});

gridSizeSelect.addEventListener('change', (e) => {
    createGrid(e.target.value);
});

btnDownload.addEventListener('click', () => {
    const size = parseInt(gridSizeSelect.value); 
    const cells = document.querySelectorAll('.cell');

    const downloadCanvas = document.createElement('canvas');
    const ctx = downloadCanvas.getContext('2d');

    const pixelSize = 20; 
    downloadCanvas.width = size * pixelSize;
    downloadCanvas.height = size * pixelSize;

    cells.forEach((cell, index) => {
        const col = index % size;
        const row = Math.floor(index / size);
        
        let cellColor = cell.style.backgroundColor;

        if (!cellColor || cellColor === 'rgba(0, 0, 0, 0)' || cellColor === '' || cellColor === defaultCellColor) {
            cellColor = '#171827'; 
        }

        ctx.fillStyle = cellColor;
        ctx.fillRect(col * pixelSize, row * pixelSize, pixelSize + 0.5, pixelSize + 0.5);
    });


    const imageURL = downloadCanvas.toDataURL("image/png");
    const downloadLink = document.createElement('a');
    downloadLink.href = imageURL;
    downloadLink.download = `pixel-art-${Date.now()}.png`;
    
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
});


createGrid(16);