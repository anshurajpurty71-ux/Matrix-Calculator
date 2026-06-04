package MatrixOperation;

public class MatrixMinor {

    public static int minor(
            int[][] matrix,
            int rows,
            int columns,
            int row,
            int column){

        int[][] minor =
                new int[rows-1][columns-1];

        int p=0;

        for(int i=0;i<rows;i++){

            if(i==row)
                continue;

            int q=0;

            for(int j=0;j<columns;j++){

                if(j==column)
                    continue;

                minor[p][q]=
                        matrix[i][j];

                q++;
            }

            p++;
        }

        return MatrixDeterminant
                .determinantCalc(
                        minor,
                        rows-1
                );
    }

}