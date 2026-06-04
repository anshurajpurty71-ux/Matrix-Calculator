<%@ page language="java"
contentType="text/html; charset=UTF-8"
pageEncoding="UTF-8"
trimDirectiveWhitespaces="true"%>

<%@ page import="MatrixOperation.MatrixAddition"%>
<%@ page import="MatrixOperation.MatrixSubtraction"%>
<%@ page import="MatrixOperation.MatrixMultiplication"%>
<%@ page import="MatrixOperation.MatrixDeterminant"%>
<%@ page import="MatrixOperation.MatrixInverse"%>

<%!
final int MAX_SIZE = 10;

String formatDouble(double v) {
    if (v == 0.0) {
        v = 0.0;
    }
    if (Math.rint(v) == v) {
        return String.valueOf((long) v);
    }
    return String.format("%.4g", v);
}

String gridStyle(int cols) {
    return "grid-template-columns:repeat(" + cols + ",var(--cell-size));";
}

boolean validSize(int rows, int cols) {
    return rows >= 1 && cols >= 1 && rows <= MAX_SIZE && cols <= MAX_SIZE;
}
%>

<%
try {
    String op = request.getParameter("op");

    if (op == null || op.trim().isEmpty()) {
%>
<div class="result-panel result-panel--error">
<h3 class="result-title">Invalid request</h3>
<p class="result-message">No operation was specified. Return to the calculator and try again.</p>
</div>
<%
        return;
    }

    int ar = Integer.parseInt(request.getParameter("ar"));
    int ac = Integer.parseInt(request.getParameter("ac"));

    if (!validSize(ar, ac)) {
%>
<div class="result-panel result-panel--error">
<h3 class="result-title">Invalid matrix size</h3>
<p class="result-message">Matrix dimensions must be between 1×1 and 10×10.</p>
</div>
<%
        return;
    }

    int[][] matrixA = new int[ar][ac];

    for (int i = 0; i < ar; i++) {
        for (int j = 0; j < ac; j++) {
            String value = request.getParameter("a" + i + j);
            if (value != null && !value.trim().isEmpty()) {
                matrixA[i][j] = Integer.parseInt(value.trim());
            } else {
                matrixA[i][j] = 0;
            }
        }
    }

    /* DETERMINANT */
    if (op.equals("det")) {

        int result = MatrixDeterminant.determinant(matrixA);

        if (result == Integer.MIN_VALUE) {
%>
<div class="result-panel result-panel--error">
<h3 class="result-title">Determinant</h3>
<p class="result-message">Matrix must be square to compute the determinant.</p>
</div>
<%
        } else {
%>
<div class="result-panel">
<h3 class="result-title">Determinant</h3>
<div class="result-scalar"><%=result%></div>
</div>
<%
        }

    /* INVERSE */
    } else if (op.equals("inv")) {

        double[][] result = MatrixInverse.inverseCalc(matrixA);

        if (result == null) {
%>
<div class="result-panel result-panel--error">
<h3 class="result-title">Inverse</h3>
<p class="result-message">Inverse is not defined for this matrix (must be square with non-zero determinant).</p>
</div>
<%
        } else {
            int cols = result[0].length;
%>
<div class="result-panel">
<h3 class="result-title">Inverse Matrix</h3>
<div class="matrix-grid" style="<%=gridStyle(cols)%>">
<%
            for (int i = 0; i < result.length; i++) {
                for (int j = 0; j < cols; j++) {
                    double v = result[i][j];
                    if (v == 0.0) {
                        v = 0.0;
                    }
%>
<div class="matrix-cell"><%=formatDouble(v)%></div>
<%
                }
            }
%>
</div>
</div>
<%
        }

    /* OPERATIONS REQUIRING MATRIX B */
    } else if (op.equals("+") || op.equals("-") || op.equals("*")) {

        int br = Integer.parseInt(request.getParameter("br"));
        int bc = Integer.parseInt(request.getParameter("bc"));

        if (!validSize(br, bc)) {
%>
<div class="result-panel result-panel--error">
<h3 class="result-title">Invalid matrix size</h3>
<p class="result-message">Matrix B dimensions must be between 1×1 and 10×10.</p>
</div>
<%
            return;
        }

        int[][] matrixB = new int[br][bc];

        for (int i = 0; i < br; i++) {
            for (int j = 0; j < bc; j++) {
                String value = request.getParameter("b" + i + j);
                if (value != null && !value.trim().isEmpty()) {
                    matrixB[i][j] = Integer.parseInt(value.trim());
                } else {
                    matrixB[i][j] = 0;
                }
            }
        }

        if ((op.equals("+") || op.equals("-")) && (ar != br || ac != bc)) {
%>
<div class="result-panel result-panel--error">
<h3 class="result-title"><%= op.equals("+") ? "Addition" : "Subtraction" %></h3>
<p class="result-message">Matrices must have the same dimensions for this operation.</p>
</div>
<%
            return;
        }

        int[][] result = null;

        if (op.equals("+")) {
            result = MatrixAddition.add(matrixA, matrixB);
        } else if (op.equals("-")) {
            result = MatrixSubtraction.subtract(matrixA, matrixB);
        } else if (op.equals("*")) {
            result = MatrixMultiplication.multiply(matrixA, matrixB);
            if (result == null) {
%>
<div class="result-panel result-panel--error">
<h3 class="result-title">Multiplication</h3>
<p class="result-message">Matrix multiplication is not possible with these dimensions (columns of A must equal rows of B).</p>
</div>
<%
                return;
            }
        }

        if (result == null) {
%>
<div class="result-panel result-panel--error">
<h3 class="result-title">Error</h3>
<p class="result-message">Could not compute the result for this operation.</p>
</div>
<%
        } else {
            int cols = result[0].length;
%>
<div class="result-panel">
<h3 class="result-title">Result Matrix</h3>
<div class="matrix-grid" style="<%=gridStyle(cols)%>">
<%
            for (int i = 0; i < result.length; i++) {
                for (int j = 0; j < cols; j++) {
%>
<div class="matrix-cell"><%=result[i][j]%></div>
<%
                }
            }
%>
</div>
</div>
<%
        }

    } else {
%>
<div class="result-panel result-panel--error">
<h3 class="result-title">Unknown operation</h3>
<p class="result-message">The requested operation is not supported.</p>
</div>
<%
    }

} catch (NumberFormatException e) {
%>
<div class="result-panel result-panel--error">
<h3 class="result-title">Invalid input</h3>
<p class="result-message">Please use whole numbers only and fill every matrix cell.</p>
</div>
<%
} catch (Exception e) {
%>
<div class="result-panel result-panel--error">
<h3 class="result-title">Server error</h3>
<p class="result-message">Something went wrong while processing your request. Try again.</p>
</div>
<%
}
%>
