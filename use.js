
const loadData = require('./custom-modules/data-loader');
const sortStringsIgnoreSpaces = require('./custom-modules/sorter');

const {
    createDirectorySync,
    writeToFileSync
} = require('./custom-modules/fs-module');

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

async function main() {
    const result = await loadData(USERS_URL, state => {
        if (state.isLoading) {
            console.log('Загрузка пользователей...');
        } else if (state.error) {
            console.log('Загрузка завершилась с ошибкой');
        } else {
            console.log('Данные успешно загружены');
        }
    });

    if (result.error) {
        console.error('Ошибка загрузки:', result.error.message);
        return;
    }

    const users = result.data;

    const sortedNames = sortStringsIgnoreSpaces(
        users.map(user => user.name)
    );

    const remainingUsers = [...users];

    const sortedUsers = sortedNames.map(name => {
        const index = remainingUsers.findIndex(
            user => user.name === name
        );

        return remainingUsers.splice(index, 1)[0];
    });

    const names = sortedUsers.map(user => user.name);
    const emails = sortedUsers.map(user => user.email);

    createDirectorySync('users');

    writeToFileSync(
        'users/names.txt',
        names.join('\n')
    );

    writeToFileSync(
        'users/emails.txt',
        emails.join('\n')
    );

    console.log('Количество пользователей:', users.length);
    console.log('Файл names.txt успешно создан');
    console.log('Файл emails.txt успешно создан');
}

main().catch(error => {
    console.error('Ошибка программы:', error.message);
    process.exitCode = 1;
});
