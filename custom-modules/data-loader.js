
async function loadData(url, onStateChange) {
    const result = {
        data: [],
        isLoading: true,
        error: null
    };

    if (typeof onStateChange === 'function') {
        onStateChange({ ...result });
    }

    try {
        if (typeof url !== 'string' || url.trim() === '') {
            throw new TypeError('Необходимо указать URL');
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }

        result.data = await response.json();

        if (!Array.isArray(result.data)) {
            throw new Error('Полученные данные не являются массивом');
        }
    } catch (error) {
        result.error = error instanceof Error
            ? error
            : new Error(String(error));
    } finally {
        result.isLoading = false;

        if (typeof onStateChange === 'function') {
            onStateChange({ ...result });
        }
    }

    return result;
}

module.exports = loadData;
