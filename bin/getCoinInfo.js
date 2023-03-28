import { getCoinInfo } from '../src/apiFunctions.js';

(async () => process.stdout.write(await getCoinInfo('btc-usd')))();
