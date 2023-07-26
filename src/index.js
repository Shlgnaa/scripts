import fs from 'fs';
import path from 'path';

const readFile = (filename) => fs.readFileSync(path.resolve(filename), 'utf8');

export default {
  getIn(file) {
    const regexp = (str) => str
      .replace(/,/g, '\n') // меняем все , на \n
      .replace(/\r?\n/g, "','")
      .split(',')
      .map((i) => `${i},`)
      .join('\n')
      .replace(/\s/g, '') // убираем все пробелы
      .replace(/,\s*$/, '') // убираем последнюю запятую
      .replace(/\r?\n/g, '') // убираем все \n
      .replace(/((.+?,){3})/g, '$1\n'); // ставим \n после каждой 3 запятой

    const data = readFile(file)
      .split('\n')
      .reduce((prev, cur) => (prev.indexOf(cur) === -1 ? [...prev, cur] : prev), [])
      .join(',');
    return `'${regexp(data)}'`;
  },
  getDiff(file, file2) {
    const data1 = readFile(file).split('\n');
    const data2 = readFile(file2).split('\n');
    const diff = data1.filter((i) => !data2.includes(i)).join('\n');
    return diff;
  },
  jsonParse(file) {
    const data = readFile(file)
      .split('\n')
      .map((i) => JSON.parse(i));
    return data
      .map((i) => i.id)
      .join('\n');
  },
};
