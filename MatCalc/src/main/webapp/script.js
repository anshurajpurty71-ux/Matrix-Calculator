const MAX_MATRIX_SIZE = 10;

const MATRIX_SETUP_HTML = `
<div class="matrix-setup">
<div class="setup-field">
<label for="ROWS_ID">Rows</label>
<input type="number" id="ROWS_ID" class="order-input-element" min="1" max="10" value="2" required>
</div>
<div class="setup-field">
<label for="COLS_ID">Columns</label>
<input type="number" id="COLS_ID" class="order-input-element" min="1" max="10" value="2" required>
</div>
<button type="button" class="btn btn-secondary btn-small" onclick="BUILD_FN">
BUILD_LABEL
</button>
</div>`;

function matrixSetupHtml(rowsId, colsId, buildFn, buildLabel) {
    return MATRIX_SETUP_HTML
        .replace(/ROWS_ID/g, rowsId)
        .replace(/COLS_ID/g, colsId)
        .replace("BUILD_FN", buildFn)
        .replace("BUILD_LABEL", buildLabel);
}

function applyGridLayout(grid, cols) {
    grid.style.display = "grid";
    grid.style.gridTemplateColumns = `repeat(${cols}, var(--cell-size))`;
    grid.style.gap = "var(--cell-gap)";
}

function createMatrixInputs(grid, prefix, rows, cols) {
    grid.innerHTML = "";
    applyGridLayout(grid, cols);
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            const input = document.createElement("input");
            input.type = "number";
            input.id = prefix + i + j;
            input.className = "matrix-cell-input";
            input.setAttribute("step", "1");
            input.setAttribute("aria-label", `${prefix} row ${i + 1} column ${j + 1}`);
            grid.appendChild(input);
        }
    }
}

function validateDimensions(rows, cols, label) {
    if (!rows || !cols || rows < 1 || cols < 1) {
        alert("Please enter valid row and column counts for " + label + ".");
        return false;
    }
    if (rows > MAX_MATRIX_SIZE || cols > MAX_MATRIX_SIZE) {
        alert(label + " cannot exceed " + MAX_MATRIX_SIZE + "×" + MAX_MATRIX_SIZE + ".");
        return false;
    }
    return true;
}

function clearOutput() {
    document.getElementById("output").innerHTML = "";
}

function setComputing(isComputing) {
    const btn = document.getElementById("btn-compute");
    if (!btn) return;
    btn.disabled = isComputing;
    btn.textContent = isComputing ? "Computing…" : "Compute Result";
    btn.setAttribute("aria-busy", isComputing ? "true" : "false");
}

function showOutputError(message) {
    document.getElementById("output").innerHTML =
        '<div class="result-panel result-panel--error">' +
        '<h3 class="result-title">Unable to compute</h3>' +
        '<p class="result-message">' + message + "</p></div>";
}

function displayInputGrid() {
    const op = document.getElementById("op").value;
    const grid1 = document.getElementById("input-tab-1");
    const grid2 = document.getElementById("input-tab-2");
    const needsTwo = op === "+" || op === "-" || op === "*";
    const labelA = needsTwo ? "Matrix A" : "Matrix";
    const buildA = needsTwo ? "Build Matrix A" : "Build Matrix";
    const buildB = "Build Matrix B";

    clearOutput();

    grid1.innerHTML =
        '<h3 class="matrix-label">' + labelA + "</h3>" +
        matrixSetupHtml("r1", "c1", "display_grid_1()", buildA) +
        '<div id="input-grid-1" class="matrix-grid"></div>';

    grid2.innerHTML =
        '<h3 class="matrix-label">Matrix B</h3>' +
        matrixSetupHtml("r2", "c2", "display_grid_2()", buildB) +
        '<div id="input-grid-2" class="matrix-grid"></div>';

    grid2.hidden = !needsTwo;
}

function display_grid_1() {
    const r = Number(document.getElementById("r1").value);
    const c = Number(document.getElementById("c1").value);
    if (!validateDimensions(r, c, "Matrix A")) return;
    createMatrixInputs(document.getElementById("input-grid-1"), "a", r, c);
}

function display_grid_2() {
    const r = Number(document.getElementById("r2").value);
    const c = Number(document.getElementById("c2").value);
    if (!validateDimensions(r, c, "Matrix B")) return;
    createMatrixInputs(document.getElementById("input-grid-2"), "b", r, c);
}

function validateMatrixCells(prefix, rows, cols, matrixName, buildButtonLabel) {
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            const el = document.getElementById(prefix + i + j);
            if (!el) {
                alert(
                    "Matrix grid is not ready.\n\n" +
                    "Click Configure Matrices, then \"" + buildButtonLabel + "\" before computing."
                );
                return false;
            }
            if (String(el.value).trim() === "") {
                alert(
                    "Please fill every cell in " + matrixName + ".\n\n" +
                    "Empty fields are not allowed."
                );
                el.focus();
                return false;
            }
        }
    }
    return true;
}

function performOperation() {
    const op = document.getElementById("op").value;
    const needsTwo = op === "+" || op === "-" || op === "*";
    let content = "";

    if (!document.getElementById("r1")) {
        alert("Click Configure Matrices first to set up your matrix.");
        return;
    }

    const r1 = Number(document.getElementById("r1").value);
    const c1 = Number(document.getElementById("c1").value);
    if (!validateDimensions(r1, c1, needsTwo ? "Matrix A" : "Matrix")) return;

    const buildA = needsTwo ? "Build Matrix A" : "Build Matrix";
    if (!validateMatrixCells("a", r1, c1, needsTwo ? "Matrix A" : "Matrix", buildA)) {
        return;
    }

    for (let i = 0; i < r1; i++) {
        for (let j = 0; j < c1; j++) {
            const el = document.getElementById("a" + i + j);
            content += "a" + i + j + "=" + encodeURIComponent(el.value) + "&";
        }
    }
    content += "ar=" + r1 + "&ac=" + c1 + "&";

    if (op !== "det" && op !== "inv") {
        const r2 = Number(document.getElementById("r2").value);
        const c2 = Number(document.getElementById("c2").value);
        if (!validateDimensions(r2, c2, "Matrix B")) return;
        if (!validateMatrixCells("b", r2, c2, "Matrix B", "Build Matrix B")) {
            return;
        }
        for (let i = 0; i < r2; i++) {
            for (let j = 0; j < c2; j++) {
                const el = document.getElementById("b" + i + j);
                content += "b" + i + j + "=" + encodeURIComponent(el.value) + "&";
            }
        }
        content += "br=" + r2 + "&bc=" + c2 + "&";
    }

    content += "op=" + encodeURIComponent(op);

    const output = document.getElementById("output");
    output.innerHTML =
        '<div class="result-panel result-panel--loading">' +
        '<p class="result-message">Computing result…</p></div>';

    setComputing(true);

    const xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
        if (xhr.readyState !== 4) return;
        setComputing(false);
        if (xhr.status === 200) {
            output.innerHTML = xhr.responseText;
        } else {
            showOutputError(
                "The server could not process your request (HTTP " + xhr.status + "). " +
                "Check that the app is deployed and calc.jsp is available."
            );
        }
    };
    xhr.onerror = function () {
        setComputing(false);
        showOutputError("Network error. Check your connection and server URL.");
    };
    xhr.open("POST", "calc.jsp", true);
    xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    xhr.send(content);
}
