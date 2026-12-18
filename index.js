require('dotenv').config();
const {
    showOsInfo,
    checkFreeMemory,
    showOsInfoWithAccess
} = require('./os');

const student = {
    firstName: process.env.FIRST_NAME,
    lastName: process.env.LAST_NAME,
    group: process.env.GROUP,
    listNumber: process.env.LIST_NUMBER,
    accessMode: process.env.ACCESS_MODE
};

console.log('Информация о студенте');

console.log('Имя:', student.firstName);
console.log('Фамилия:', student.lastName);
console.log('Группа:', student.group);
console.log('Номер по списку:', student.listNumber);
console.log('Режим доступа:', student.accessMode);

console.log('\n');
checkFreeMemory();

showOsInfoWithAccess();
