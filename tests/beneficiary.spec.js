const { test, expect } = require('@playwright/test');

const { beneficiarySchema } =
    require('../schemas/beneficiarySchema');

const { SchemaValidator } =
    require('../utils/SchemaValidator');

const schemaValidator = new SchemaValidator();

test('Validate beneficiary API schema @beneficiary', async () => {

    // Simulated API response for schema practice
    const responseBody = {
        beneficiaryId: 101,
        beneficiaryName: 'David',
        bankName: 'ABC Bank',
        currency: 'INR',
        status: 'ACTIVE'
    };

    const result = schemaValidator.validate(
        responseBody,
        beneficiarySchema
    );

    expect(
        result.isValid,
        JSON.stringify(result.errors, null, 2)
    ).toBe(true);

    expect(responseBody.beneficiaryId).toBe(101);
    expect(responseBody.status).toBe('ACTIVE');
});