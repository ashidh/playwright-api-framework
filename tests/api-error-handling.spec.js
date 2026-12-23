const { test, expect } = require('playwright/test');

test('Api error handling', async ({ request }) => {

    try {
        const response = await request.get('https://jsonplaceholder.typicode.com/users/2');

        console.log('Response status:', response.status());
        const responseBody = await response.text();

        if (!response.ok()) {
            console.log('Api failed');
            console.log('Response:', responseBody);
        }
        else {
            console.log('Response:', responseBody);
            expect(response.status()).toBe(200);
        }

    }
    catch (error) {
        console.log('Request failed:', error.message);
        throw error;
    }

});