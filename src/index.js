import fs from 'fs';
import path from 'path';

const readFile = (filename) => fs.readFileSync(path.resolve(filename), 'utf8');

export default {
  addDriver(file) {
    const reg = (str) => str.replace(/ /g, ',').replace(/[0-9]/g, '');
    const csvHeader = 'CompanyName,Occupation,LastName,FirstName,MiddleName,Phone,PersonalNr,TerminalPassword';
    const data = readFile(file).split('\n');
    const terminalPassword = data
      .slice(1)
      .join()
      .replace(/\D+/g, ' ')
      .split(' ')
      .filter((i) => i.trim());
    const firstStr = data[0].split(',');
    firstStr[2] = firstStr[2].replace(/ /g, ',');
    const { 0: companyName, 1: occupation } = firstStr;
    const obj = {
      companyName,
      occupation,
      emptyStr: '',
    };
    const result = data
      .slice(1)
      .map((i, t) => `${Object.values(obj)}${reg(i)}${','.repeat(1)}${terminalPassword[t] ?? ','}${','}${1}`)
      .join('\n');
    return `${csvHeader}${'\n'}${firstStr.join()}${'\n'}${result}`;
  },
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
  statusUpd(file) {
    const data = readFile(file)
      .replace(/,/g, '')
      .split('\n')
      .map((line) => `(${line.split('\t').join(', ')})`)
      .join(',\n');
    return data;
  },
  coordUpd(file) {
    const query = readFile(file)
      .replace(/^.*?(?=sg)/gm, '') // уберает все символы до sg (построчно)
      .replace(/(?<=\s\d+),/g, '.') // замена запятых в данных на точки
      .replace(/,/g, ' ') // замена запятых-разделителей на пробел
      .split('\n') // деление на апдейты
      .filter(({ length: i }) => i)
      .map((i) => {
        const [shippingGroupId, latitude, longitude] = i.split(/\s+/g);
        return `UPDATE letu_shipping_group
SET latitude = '${latitude}', longitude = '${longitude}'
WHERE shipping_group_id = '${shippingGroupId}'\n`;
      })
      .join('\n');
    return query;
  },
  amountUpd(file) {
    const query = readFile(file)
      .replace(/,/g, '.')
      .split('\n')
      .map((i) => {
        const [eshopId, amount] = i.split(/\s+/g);
        const currentDate = new Date();
        currentDate.setHours(currentDate.getHours() + 3);
        const formattedDate = currentDate
          .toISOString()
          .slice(0, 19)
          .replace('T', ' ');
        return `update [Exchange_DAX_Letu].[dbo].[tblATGtoAxaptaHead] set AmountPurch = '${amount}', AmountFull = '${amount}'
where RequestType = 'processRequest' and InsertedDateTime > '${formattedDate}' and EShopId = '${eshopId}'\n`;
      })
      .join('\n');
    return query;
  },
};
