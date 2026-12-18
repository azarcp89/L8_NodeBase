
const fsModule = require('./sync');

const folder = 'fs-test';
const originalFile = 'fs-test/demo.txt';
const copiedFile = 'fs-test/copy.txt';

fsModule.createDirectorySync(folder);
console.log('Папка создана');

fsModule.writeToFileSync(
    originalFile,
    'HELLO NODE 123! THIS IS A TEST 456.'
);
console.log('Информация записана');

console.log(
    'Содержимое файла:',
    fsModule.readFromFileSync(originalFile)
);

fsModule.replaceFileContentSync(
    originalFile,
    'NEW INFORMATION 789'
);

console.log(
    'После изменения:',
    fsModule.readFromFileSync(originalFile)
);

fsModule.clearFileSync(originalFile);

console.log(
    'После очистки:',
    JSON.stringify(fsModule.readFromFileSync(originalFile))
);

fsModule.writeToFileSync(
    originalFile,
    'HELLO NODE 123! THIS IS A TEST 456.'
);

console.log(
    'После удаления шума:',
    fsModule.removeNoiseSync(originalFile)
);

fsModule.copyFileSyncCustom(
    originalFile,
    copiedFile
);
console.log('Файл скопирован');

console.log('\nФайлы проекта:');
fsModule.listProjectFilesSync();

fsModule.deleteDirectorySync(folder);
console.log('\nТестовая папка удалена');
