
const fs = require('fs').promises;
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

async function writeToFileAsync(filePath, content) {
    const targetPath = resolveProjectPath(filePath);

    await fs.mkdir(path.dirname(targetPath), {
        recursive: true
    });

    await fs.writeFile(targetPath, String(content), 'utf8');

    return targetPath;
}

async function readFromFileAsync(filePath) {
    const targetPath = resolveProjectPath(filePath);

    return await fs.readFile(targetPath, 'utf8');
}

async function replaceFileContentAsync(filePath, newContent) {
    const targetPath = resolveProjectPath(filePath);

    await fs.mkdir(path.dirname(targetPath), {
        recursive: true
    });

    await fs.writeFile(targetPath, String(newContent), 'utf8');

    return targetPath;
}

async function clearFileAsync(filePath) {
    const targetPath = resolveProjectPath(filePath);

    try {
        const stats = await fs.stat(targetPath);

        if (!stats.isFile()) {
            throw new Error('Указанный путь не является файлом');
        }
    } catch (error) {
        if (error.code === 'ENOENT') {
            throw new Error('Файл не найден');
        }

        throw error;
    }

    await fs.truncate(targetPath, 0);

    return targetPath;
}

async function removeNoiseAsync(filePath) {
    const targetPath = resolveProjectPath(filePath);

    const content = await fs.readFile(targetPath, 'utf8');

    const cleanedContent = content
        .replace(/\d/g, '')
        .toLowerCase();

    await fs.writeFile(targetPath, cleanedContent, 'utf8');

    return cleanedContent;
}

async function copyFileAsync(sourcePath, destinationPath) {
    const source = resolveProjectPath(sourcePath);
    const destination = resolveProjectPath(destinationPath);

    if (source === destination) {
        throw new Error('Нельзя копировать файл в самого себя');
    }

    const stats = await fs.stat(source);

    if (!stats.isFile()) {
        throw new Error('Исходный путь не является файлом');
    }

    await fs.mkdir(path.dirname(destination), {
        recursive: true
    });

    await fs.copyFile(source, destination);

    return destination;
}

async function createDirectoryAsync(directoryPath) {
    const targetPath = resolveProjectPath(directoryPath);

    await fs.mkdir(targetPath, {
        recursive: true
    });

    return targetPath;
}

async function deleteDirectoryAsync(directoryPath) {
    const targetPath = resolveProjectPath(directoryPath);

    checkDirectoryForDeletion(targetPath);

    await fs.rm(targetPath, {
        recursive: true,
        force: true
    });

    return targetPath;
}

async function listProjectFilesAsync() {
    const result = [];

    async function searchDirectory(directory) {
        const entries = await fs.readdir(directory, {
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
                await searchDirectory(fullPath);
            } else if (entry.isFile()) {
                result.push(relativePath);
            }
        }
    }

    await searchDirectory(PROJECT_ROOT);

    result.forEach(file => console.log(file));

    return result;
}

async function deleteProjectContentsAsync(confirmation) {
    if (confirmation !== 'DELETE_PROJECT_CONTENTS') {
        throw new Error('Для удаления требуется явное подтверждение');
    }

    const entries = await fs.readdir(PROJECT_ROOT, {
        withFileTypes: true
    });

    const deletedItems = [];

    for (const entry of entries) {
        if (SERVICE_ITEMS.has(entry.name)) {
            continue;
        }

        const targetPath = path.join(PROJECT_ROOT, entry.name);

        await fs.rm(targetPath, {
            recursive: true,
            force: true
        });

        deletedItems.push(entry.name);
    }

    return deletedItems;
}

module.exports = {
    writeToFileAsync,
    readFromFileAsync,
    replaceFileContentAsync,
    clearFileAsync,
    removeNoiseAsync,
    copyFileAsync,
    createDirectoryAsync,
    deleteDirectoryAsync,
    listProjectFilesAsync,
    deleteProjectContentsAsync
};
