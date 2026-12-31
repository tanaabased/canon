import canon from '@tanaab/canon/lint/eslint';
import { globalIgnores } from 'eslint/config';

export default [...canon, globalIgnores(['skills/cloud-reader-format-probe/references/*'])];
