const { test: base } = require('@playwright/test');

const { APIUtils } = require('../utils/APIUtils');
const { apiConfig } = require('../config/apiConfig');

const test = base.extend({

    api: async ({ request }, use) => {

        const api = new APIUtils(
            request,
            apiConfig.baseURL
        );

        // Authenticate before the test
        await api.login(
            'testuser',
            'password123'
        );

        // Provide authenticated API utility to test
        await use(api);

    }

});

module.exports = { test };