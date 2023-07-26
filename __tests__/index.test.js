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

test('getIn', async () => {
  const data = getPath('getInBefore.txt');
  const fu = script.getIn(data);
  const equal = await readFile('getInAfter.txt');
  expect(fu).toEqual(equal);
});
