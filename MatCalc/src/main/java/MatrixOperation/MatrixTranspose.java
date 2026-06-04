package MatrixOperation;

public class MatrixTranspose {

    public static int[][] transposeCalc(
            int[][] matrix,
            int r,
            int c){

        int[][] result=
                new int[c][r];

        for(int i=0;i<r;i++){

            for(int j=0;j<c;j++){

                result[j][i]=
                        matrix[i][j];
            }
        }

        return result;
    }

}
