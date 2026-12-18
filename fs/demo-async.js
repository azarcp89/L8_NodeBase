
const fsModule = require('./async');

const folder = 'fs-test';
const originalFile = 'fs-test/demo.txt';
const copiedFile = 'fs-test/copy.txt';

async function run() {
    await fsModule.createDirectoryAsync(folder);

    try {
        console.log('Папка создана');

        await fsModule.writeToFileAsync(
            originalFile,
            'HELLO NODE 123! THIS IS A TEST 456.'
        );

        console.log('Информация записана');

        console.log(
            'Содержимое файла:',
            await fsModule.readFromFileAsync(originalFile)
        );

        await fsModule.replaceFileContentAsync(
            originalFile,
            'NEW INFORMATION 789'
        );

        console.log(
            'После изменения:',
            await fsModule.readFromFileAsync(originalFile)
        );

        await fsModule.clearFileAsync(originalFile);

        console.log(
            'После очистки:',
            JSON.stringify(
                await fsModule.readFromFileAsync(originalFile)
            )
        );

        await fsModule.writeToFileAsync(
            originalFile,
            'HELLO NODE 123! THIS IS A TEST 456.'
        );

        console.log(
            'После удаления шума:',
            await fsModule.removeNoiseAsync(originalFile)
        );

        await fsModule.copyFileAsync(
            originalFile,
            copiedFile
        );

        console.log('Файл скопирован');

        console.log('\nФайлы проекта:');

        await fsModule.listProjectFilesAsync();

    } finally {
        await fsModule.deleteDirectoryAsync(folder);
        console.log('\nТестовая папка удалена');
    }
}

run().catch(error => {
    console.error('Ошибка:', error.message);
    process.exitCode = 1;
});
