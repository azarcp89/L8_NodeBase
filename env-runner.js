
const path = require('path');
const dotenv = require('dotenv');

const environment = process.argv[2];

const allowedEnvironments = new Set([
    'development',
    'production',
    'domain'
]);

if (!allowedEnvironments.has(environment)) {
    console.error('Указан неправильный режим запуска');
    process.exitCode = 1;
} else {
    const envFile = path.join(
        __dirname,
        `.env.${environment}`
    );

    const configResult = dotenv.config({
        path: envFile,
        override: true
    });

    if (configResult.error) {
        throw configResult.error;
    }

    console.log('Режим работы приложения:', process.env.MODE);

    require('./index');
}
