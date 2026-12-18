
const fs = require('fs');
const path = require('path');

const PROJECT_ROOT = path.resolve(__dirname, '..');

const SERVICE_ITEMS = new Set([
    'node_modules',
    '.git',
    '.idea',
    '.env',
    '.env.development',
    '.env.production',
    '.env.domain',
    '.gitignore',
    'package.json',
    'package-lock.json'
]);

function resolveProjectPath(filePath) {
    if (typeof filePath !== 'string' || filePath.trim() === '') {
        throw new TypeError('Необходимо указать путь к файлу или папке');
    }

    const absolutePath = path.resolve(PROJECT_ROOT, filePath);
    const relativePath = path.relative(PROJECT_ROOT, absolutePath);

    if (
        relativePath === '..' ||
        relativePath.startsWith(`..${path.sep}`) ||
        path.isAbsolute(relativePath)
    ) {
        throw new Error('Работа за пределами проекта запрещена');
    }

    return absolutePath;
}

function checkDirectoryForDeletion(directoryPath) {
    if (directoryPath === PROJECT_ROOT) {
        throw new Error('Удаление корневой папки проекта запрещено');
    }

    const relativePath = path.relative(PROJECT_ROOT, directoryPath);
    const firstPart = relativePath.split(path.sep)[0];

    if (SERVICE_ITEMS.has(firstPart)) {
        throw new Error('Удаление служебных элементов запрещено');
    }
}

function writeToFileSync(filePath, content) {
    const targetPath = resolveProjectPath(filePath);

    fs.mkdirSync(path.dirname(targetPath), {
        recursive: true
    });

    fs.writeFileSync(targetPath, String(content), 'utf8');

    return targetPath;
}

function readFromFileSync(filePath) {
    const targetPath = resolveProjectPath(filePath);

    return fs.readFileSync(targetPath, 'utf8');
}

function replaceFileContentSync(filePath, newContent) {
    const targetPath = resolveProjectPath(filePath);

    fs.mkdirSync(path.dirname(targetPath), {
        recursive: true
    });

    if (!fs.existsSync(targetPath)) {
        fs.writeFileSync(targetPath, '', 'utf8');
    }

    fs.truncateSync(targetPath, 0);
    fs.writeFileSync(targetPath, String(newContent), 'utf8');

    return targetPath;
}

function clearFileSync(filePath) {
    const targetPath = resolveProjectPath(filePath);

    if (!fs.existsSync(targetPath)) {
        throw new Error('Файл не найден');
    }

    fs.truncateSync(targetPath, 0);

    return targetPath;
}

function removeNoiseSync(filePath) {
    const targetPath = resolveProjectPath(filePath);

    const content = fs.readFileSync(targetPath, 'utf8');

    const cleanedContent = content
        .replace(/\d/g, '')
        .toLowerCase();

    fs.writeFileSync(targetPath, cleanedContent, 'utf8');

    return cleanedContent;
}

function copyFileSyncCustom(sourcePath, destinationPath) {
    const source = resolveProjectPath(sourcePath);
    const destination = resolveProjectPath(destinationPath);

    if (!fs.existsSync(source)) {
        throw new Error('Исходный файл не найден');
    }

    if (source === destination) {
        throw new Error('Нельзя копировать файл в самого себя');
    }

    fs.mkdirSync(path.dirname(destination), {
        recursive: true
    });

    fs.copyFileSync(source, destination);

    return destination;
}

function createDirectorySync(directoryPath) {
    const targetPath = resolveProjectPath(directoryPath);

    fs.mkdirSync(targetPath, {
        recursive: true
    });

    return targetPath;
}

function deleteDirectorySync(directoryPath) {
    const targetPath = resolveProjectPath(directoryPath);

    checkDirectoryForDeletion(targetPath);

    fs.rmSync(targetPath, {
        recursive: true,
        force: true
    });

    return targetPath;
}

function listProjectFilesSync() {
    const result = [];

    function searchDirectory(directory) {
        const entries = fs.readdirSync(directory, {
            withFileTypes: true
        });

        for (const entry of entries) {
            const fullPath = path.join(directory, entry.name);

            const relativePath = path.relative(
                PROJECT_ROOT,
                fullPath
            );

            const firstPart = relativePath.split(path.sep)[0];

            if (SERVICE_ITEMS.has(firstPart)) {
                continue;
            }

            if (entry.isDirectory()) {
                searchDirectory(fullPath);
            } else if (entry.isFile()) {
                result.push(relativePath);
            }
        }
    }

    searchDirectory(PROJECT_ROOT);

    result.forEach(file => console.log(file));

    return result;
}

function deleteProjectContentsSync(confirmation) {
    if (confirmation !== 'DELETE_PROJECT_CONTENTS') {
        throw new Error('Для удаления требуется явное подтверждение');
    }

    const entries = fs.readdirSync(PROJECT_ROOT, {
        withFileTypes: true
    });

    const deletedItems = [];

    for (const entry of entries) {
        if (SERVICE_ITEMS.has(entry.name)) {
            continue;
        }

        const targetPath = path.join(PROJECT_ROOT, entry.name);

        fs.rmSync(targetPath, {
            recursive: true,
            force: true
        });

        deletedItems.push(entry.name);
    }

    return deletedItems;
}

module.exports = {
    writeToFileSync,
    readFromFileSync,
    replaceFileContentSync,
    clearFileSync,
    removeNoiseSync,
    copyFileSyncCustom,
    createDirectorySync,
    deleteDirectorySync,
    listProjectFilesSync,
    deleteProjectContentsSync
};
