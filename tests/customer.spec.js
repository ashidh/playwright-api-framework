
const { test, expect } = require('@playwright/test');

const { customerSchema } = require('../schemas/customerSchema');
const { SchemaValidator } = require('../utils/SchemaValidator');

const schemaValidator = new SchemaValidator();

test('Validate customer API response schema @customer', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/users/2'
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    // Reusable schema validation
    const result = schemaValidator.validate(
        responseBody,
        customerSchema
    );

    expect(
        result.isValid,
        JSON.stringify(result.errors, null, 2)
    ).toBe(true);

    // Business-level assertions
    expect(responseBody.id).toBe(2);
    expect(responseBody.email).toContain('@');

});
