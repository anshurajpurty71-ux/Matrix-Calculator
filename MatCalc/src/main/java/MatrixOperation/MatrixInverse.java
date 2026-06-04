package MatrixOperation;

public class MatrixInverse {

    public static double[][] inverseCalc(
            int[][] matrix){

        int r=matrix.length;
        int c=matrix[0].length;

        if(r!=c)
            return null;

        int d=
        MatrixDeterminant
        .determinant(matrix);

        if(d==0)
            return null;

        double[][] matrix2=
                new double[r][c];

        for(int i=0;i<r;i++){

            for(int j=0;j<c;j++){

                matrix2[i][j]=

                (1.0/d)

                *

                Math.pow(
                        -1,
                        i+j)

                *

                MatrixMinor.minor(
                        matrix,
                        r,
                        c,
                        i,
                        j);

            }
        }

        double[][] result=
                transposeCalcDouble(
                        matrix2,
                        r,
                        c);

        for(int i=0;i<r;i++){
            for(int j=0;j<c;j++){
                result[i][j]=normalizeZero(result[i][j]);
            }
        }

        return result;

    }

    /** Converts -0.0 from signed zero arithmetic to 0.0 */
    private static double normalizeZero(double value){
        return value == 0.0 ? 0.0 : value;
    }


    public static double[][] transposeCalcDouble(

            double[][] matrix,
            int r,
            int c){

        double[][] result=
                new double[c][r];

        for(int i=0;i<r;i++){

            for(int j=0;j<c;j++){

                result[j][i]=
                        matrix[i][j];

            }
        }

        return result;

    }

}