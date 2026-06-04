package MatrixOperation;

public class MatrixDeterminant {

    public static int determinant(
            int[][] matrix){

        int rows = matrix.length;
        int columns = matrix[0].length;

        if(rows != columns){
            return Integer.MIN_VALUE;
        }

        return determinantCalc(
                matrix,
                rows
        );
    }


    public static int determinantCalc(
            int[][] matrix,
            int size){

        if(size==1){
            return matrix[0][0];
        }

        if(size==2){

            return matrix[0][0]
                    *
                    matrix[1][1]

                    -

                    matrix[0][1]
                    *
                    matrix[1][0];
        }

        int det=0;

        for(int i=0;i<size;i++){

            int[][] minor =
                    getMinor(
                    matrix,
                    size,
                    i,
                    0
            );

            det +=
            Math.pow(-1,i)
            *
            matrix[i][0]
            *
            determinantCalc(
                    minor,
                    size-1
            );
        }

        return det;
    }


    public static int[][] getMinor(
            int[][] matrix,
            int size,
            int row,
            int column){

        int[][] minor =
                new int[size-1][size-1];

        int r=0;

        for(int i=0;i<size;i++){

            if(i==row)
                continue;

            int c=0;

            for(int j=0;j<size;j++){

                if(j==column)
                    continue;

                minor[r][c]=
                        matrix[i][j];

                c++;
            }

            r++;
        }

        return minor;
    }

}