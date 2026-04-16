import { MATRIX_STANDARDS } from '../model/catalogs';
import { evaluateCompatibility } from './evaluate-compatibility';
import type { MatrixCell, ThreadSize, ThreadStandard } from '../model/types';

export const buildMatrix = (size: ThreadSize): MatrixCell[] =>
  MATRIX_STANDARDS.flatMap((maleStandard) =>
    MATRIX_STANDARDS.map((femaleStandard) => ({
      maleStandard,
      femaleStandard,
      result: evaluateCompatibility(
        { standard: maleStandard, gender: 'male', size },
        { standard: femaleStandard, gender: 'female', size },
      ),
    })),
  );

export const matrixLookup = (
  cells: MatrixCell[],
  maleStandard: ThreadStandard,
  femaleStandard: ThreadStandard,
) => cells.find((cell) => cell.maleStandard === maleStandard && cell.femaleStandard === femaleStandard);
