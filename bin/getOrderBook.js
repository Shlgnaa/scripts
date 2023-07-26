import { getOrderBook } from '../src/apiFunctions.js';

(async () => process.stdout.write(await getOrderBook('btc-usd')))();