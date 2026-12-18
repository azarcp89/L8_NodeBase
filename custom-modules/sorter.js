function sortStringsIgnoreSpaces(strings) {
    if (!Array.isArray(strings)) {
        throw new TypeError('Ожидается массив строк');
    }

    if (strings.some(item => typeof item !== 'string')) {
        throw new TypeError('Все элементы должны быть строками');
    }

    return [...strings].sort((first, second) => {
        const normalizedFirst = first
            .replace(/\s+/g, '')
            .toLocaleLowerCase('ru');

        const normalizedSecond = second
            .replace(/\s+/g, '')
            .toLocaleLowerCase('ru');

        return normalizedFirst.localeCompare(normalizedSecond, 'ru');
    });
}

module.exports = sortStringsIgnoreSpaces;
