
const syncFs = require('../fs/sync');
const asyncFs = require('../fs/async');

module.exports = {
    ...syncFs,
    ...asyncFs,
    sync: syncFs,
    async: asyncFs
};
