
const bcrypt = require('bcrypt');
const { performance } = require('perf_hooks');

const passwords = [
    '123456789',
    '987654321',
    'qwerty',
    'qwerty123',
    'ytrewq',
    'ytrewq321',
    'RandomPassword',
    'admin123',
    'hihihihi1212',
    '67sixseven67',
    'HelloWorld',
    'pas123pas456',
    '192837465'
];

const saltRounds = 5;

async function hashPassword(password, index) {
    const startTime = performance.now();

    const hash = await bcrypt.hash(password, saltRounds);

    const endTime = performance.now();
    const elapsedTime = endTime - startTime;

    console.log(
        `Пароль №${index + 1} обработан за ${elapsedTime.toFixed(2)} мс`
    );

    return {
        index: index + 1,
        hash,
        elapsedTime
    };
}

async function hashAllPasswords() {
    const results = await Promise.all(
        passwords.map((password, index) =>
            hashPassword(password, index)
        )
    );

    const totalTime = results.reduce(
        (sum, result) => sum + result.elapsedTime,
        0
    );

    console.log('\n===== РЕЗУЛЬТАТЫ =====');
    console.log('Количество паролей:', results.length);
    console.log('Среднее время:', (totalTime / results.length).toFixed(2), 'мс');

    console.log('\nВывод:');
    console.log(
        'Все 13 паролей отправлены на хеширование одновременно ' +
        'с помощью Promise.all().'
    );

    console.log(
        'Время обработки различается из-за ограничений пула потоков libuv, ' +
        'загрузки процессора и ожидания выполнения операций.'
    );

    console.log(
        'Чем больше значение saltRounds, тем больше времени требуется bcrypt для хеширования.'
    );
}

hashAllPasswords().catch(error => {
    console.error('Ошибка хеширования:', error.message);
    process.exitCode = 1;
});
