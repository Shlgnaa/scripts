import path from 'path';
import { promises as fs } from 'fs';
import script from '../src/index.js';

const getPath = (filename) => path.join('__tests__', '__fixtures__', filename);
const readFile = (filename) => fs.readFile(getPath(filename), 'utf-8');
const getCurrentFormattedDate = () => {
  const currentDate = new Date();
  currentDate.setHours(currentDate.getHours() + 3);
  const formattedDate = currentDate.toISOString().slice(0, 19).replace('T', ' ');
  return formattedDate;
};

test('addDriver', async () => {
  const data = getPath('addDriverBefore.txt');
  const fu = script.addDriver(data);
  const equal = await readFile('addDriverAfter.csv');
  expect(fu).toEqual(equal);
});

test('getIn', async () => {
  const data = getPath('getInBefore.txt');
  const fu = script.getIn(data);
  const equal = await readFile('getInAfter.txt');
  expect(fu).toEqual(equal);
});

test('statusUpd', async () => {
  const data = getPath('statusUpdBefore.txt');
  const fu = script.statusUpd(data);
  const equal = await readFile('statusUpdAfter.txt');
  expect(fu).toEqual(equal);
});

test('coordUpd', async () => {
  const data = getPath('coordUpdBefore.txt');
  const fu = script.coordUpd(data);
  const equal = await readFile('coordUpdAfter.txt');
  expect(fu).toEqual(equal);
});

test('amountUpd', async () => {
  const data = getPath('amountUpdBefore.txt');
  const fu = script.amountUpd(data);
  const equal = `update [Exchange_DAX_Letu].[dbo].[tblATGtoAxaptaHead] set AmountPurch = '181.000000', AmountFull = '181.000000'
where RequestType = 'processRequest' and InsertedDateTime > '${getCurrentFormattedDate()}' and EShopId = '8973899133'\n
update [Exchange_DAX_Letu].[dbo].[tblATGtoAxaptaHead] set AmountPurch = '1522.000000', AmountFull = '1522.000000'
where RequestType = 'processRequest' and InsertedDateTime > '${getCurrentFormattedDate()}' and EShopId = '8973954894'\n
update [Exchange_DAX_Letu].[dbo].[tblATGtoAxaptaHead] set AmountPurch = '2263.000000', AmountFull = '2263.000000'
where RequestType = 'processRequest' and InsertedDateTime > '${getCurrentFormattedDate()}' and EShopId = '8974127179'
`;
  expect(fu).toEqual(equal);
});
