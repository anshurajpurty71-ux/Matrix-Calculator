package MatrixOperation;

public class MatrixSubtraction {
	public static int[][] subtract(
            int[][] a,
            int[][] b){

        int row=a.length;
        int col=a[0].length;

        int result[][]=
                new int[row][col];

        for(int i=0;i<row;i++){

            for(int j=0;j<col;j++){

                result[i][j]=
                        a[i][j]-b[i][j];
            }
        }

        return result;
    }

}
