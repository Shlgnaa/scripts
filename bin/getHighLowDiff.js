import { getHighLowDiff } from '../src/apiFunctions.js';

(async () => process.stdout.write(await getHighLowDiff()))();
