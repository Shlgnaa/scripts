import path from 'path';
import fs from 'fs';

const getPath = (filePath) => fs.readFileSync(path.resolve(filePath), 'utf8');
const data = JSON.parse(getPath('data.json'));
const stores = data.stock.stocks[34];

const mapping = {
  goodsName: (obj) => obj.displayedName.displayedName.value,

  storeNumberFilter: () => Object.entries(stores)
    .filter((i) => i[1] !== '0')
    .map((i) => i[0]),

  maxQuantityGoods: () => Object.fromEntries([
    Object.entries(stores)
      .reduce(([_, max], [key, value]) => (+max < +value ? [key, value] : [_, max])),
  ]),
};
console.log(mapping.goodsName(data)); // получить название товара
console.log(mapping.storeNumberFilter()); // получить массив номеров магазинов
console.log(mapping.maxQuantityGoods()); // найти максимальное количество товара в регионе