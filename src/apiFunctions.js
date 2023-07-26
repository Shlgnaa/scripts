import axios from 'axios';

const coinDataMapping = (i) => `Symbol: ${i.symbol}\nHigh: ${i.high}\nLow: ${i.low}\nQuoteVolume: ${i.quoteVolume}`;

const getCoinInfo = async (coinName) => {
  const redactedName = coinName.toUpperCase();
  const response = await axios.get(`https://api.bittrex.com/v3/markets/${redactedName}/summary`); // данные по монете за 24 ч
  const coinData = response.data;
  return coinDataMapping(coinData);
};

const getHighLowDiff = async () => {
  const url = await axios.get('https://api.bittrex.com/v3/markets/summaries');
  const btcMarkets = url.data.filter((i) => i.symbol.slice(-3) === 'BTC'); // инфо по всем btc рынкам

  // разница торгов > % за 24ч
  const highLowDiff = btcMarkets
    .filter((i) => ((i.high - i.low) / i.high) * 100 > 25 && i.low >= '0.000000030000')
    .map((i) => coinDataMapping(i))
    .join('\n\n');
  return highLowDiff;
};

const getOrderBook = async (coinName, depth = 5) => {
  const redactedName = coinName.toUpperCase();
  const url = `https://api.bittrex.com/v3/markets/${redactedName}/orderbook?depth=500`;
  const response = await axios.get(url);
  const coinData = response.data; // объект из двух масивов (bid/зеленое, ask/красное) объектов (quantity, rate)

  const bidItems = coinData.bid.map((item) => `quantity: '${item.quantity}', rate: '${item.rate}'`).slice(0, depth).join(',\n');
  const askItems = coinData.ask.map((item) => `quantity: '${item.quantity}', rate: '${item.rate}'`).slice(0, depth).join(',\n');

  const message = `Bid:\n${bidItems}\nAsk:\n${askItems}`;
  return message;
};

export {
  getCoinInfo,
  getOrderBook,
  getHighLowDiff,
};
