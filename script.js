// --- 1. Project 2: Color Palette Generator ---
const generateBtn = document.getElementById('generate-palette-btn');
if (generateBtn) {
    function getRandomColor() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
    }

    function createColorBox(color) {
        const box = document.createElement('div');
        box.className = 'color-box';
        box.style.backgroundColor = color;
        box.textContent = color;
        
        box.addEventListener('click', () => {
            navigator.clipboard.writeText(color).then(() => {
                alert('Color copied: ' + color);
            });
        });
        return box;
    }

    function generatePalette() {
        const paletteContainer = document.getElementById('palette');
        if (paletteContainer) {
            paletteContainer.innerHTML = '';
            for (let i = 0; i < 5; i++) {
                const color = getRandomColor();
                const box = createColorBox(color);
                paletteContainer.appendChild(box);
            }
        }
    }

    generateBtn.addEventListener('click', generatePalette);
    generatePalette();
}

// --- 2. Project 3: Interactive Data Table ---
const tableContainer = document.getElementById('table-container');
if (tableContainer) {
    const tableData = [
        ['1', 'John Doe', 'Developer', 'Active'],
        ['2', 'Jane Smith', 'Designer', 'Pending'],
        ['3', 'Bob Johnson', 'Manager', 'Active'],
        ['4', 'Alice Brown', 'QA Engineer', 'Inactive']
    ];

    function createTable() {
        const table = document.createElement('table');
        table.className = 'data-table';
        
        const headers = ['ID', 'Name', 'Role', 'Status'];
        const headerRow = document.createElement('tr');
        headers.forEach(headerText => {
            const th = document.createElement('th');
            th.textContent = headerText;
            headerRow.appendChild(th);
        });
        table.appendChild(headerRow);
        
        tableData.forEach(rowData => {
            const row = document.createElement('tr');
            rowData.forEach(cellText => {
                const cell = document.createElement('td');
                cell.textContent = cellText;
                row.appendChild(cell);
            });
            table.appendChild(row);
        });
        tableContainer.appendChild(table);
    }
    createTable();
}

// --- 3. Project 4: Interactive Modal ---
const modal = document.getElementById('modal');
const openBtn = document.getElementById('openModal');
const closeBtn = document.getElementById('closeModal');
const confirmBtn = document.getElementById('confirmBtn');
const cancelBtn = document.getElementById('cancelBtn');

if (modal && openBtn) {
    function showModal() {
        modal.style.display = 'flex';
    }

    function hideModal() {
        modal.style.display = 'none';
    }

    openBtn.addEventListener('click', showModal);
    
    if (closeBtn) closeBtn.addEventListener('click', hideModal);
    if (cancelBtn) cancelBtn.addEventListener('click', hideModal);

    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
            alert('Action confirmed successfully!');
            hideModal();
        });
    }

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            hideModal();
        }
    });
}