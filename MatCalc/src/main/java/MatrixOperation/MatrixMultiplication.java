package MatrixOperation;

public class MatrixMultiplication {

    public static int[][] multiply(
            int[][] matrix1,
            int[][] matrix2){

        int rows1 = matrix1.length;
        int columns1 = matrix1[0].length;

        int rows2 = matrix2.length;
        int columns2 = matrix2[0].length;

        if(columns1 != rows2){
            return null;
        }

        int[][] prod =
                new int[rows1][columns2];

        for(int i=0;i<rows1;i++){

            for(int j=0;j<columns2;j++){

                for(int p=0;
                    p<columns1;
                    p++){

                    prod[i][j] +=
                    matrix1[i][p]
                    *
                    matrix2[p][j];
                }
            }
        }

        return prod;
    }
}