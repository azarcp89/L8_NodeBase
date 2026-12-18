const os = require('os');

function showOsInfo() {
    console.log('\nИнформация об ОС ');

    console.log('Платформа:', os.platform());

    const freeMemory = os.freemem();
    const freeMemoryGB = freeMemory / (1024 ** 3);

    console.log('Свободная память:', freeMemoryGB.toFixed(2), 'GB');

    console.log('Главная директория:', os.homedir());

    console.log('Имя компьютера:', os.hostname());

    console.log('Сетевые интерфейсы:');

    const interfaces = os.networkInterfaces();

    for (const [name, addresses] of Object.entries(interfaces)) {
        console.log(`Интерфейс: ${name}`);

        addresses.forEach(address => {
            console.log(
                `  Адрес: ${address.address}, ` +
                `Тип: ${address.family}`
            );
        });
    }
    console.log("\n");
}


function checkFreeMemory() {
    const freeMemory = os.freemem();

    const freeMemoryGB = freeMemory / (1024 ** 3);

    console.log('\nПроверка памяти');

    if (freeMemory > 4 * (1024 ** 3)) {
        console.log('Свободной памяти больше 4 GB');
        return true;
    } else {
        console.log('Свободной памяти недостаточно');
        return false;
    }
}


function showOsInfoWithAccess() {
    if (process.env.ACCESS_MODE === 'admin') {
        console.log('\nДоступ разрешён');
        showOsInfo();
    } else {
        console.log('\nДоступ запрещён!');
    }
}


module.exports = {
    showOsInfo,
    checkFreeMemory,
    showOsInfoWithAccess
};