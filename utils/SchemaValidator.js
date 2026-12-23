
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

class SchemaValidator {

    constructor() {
        this.ajv = new Ajv({ allErrors: true });
        addFormats(this.ajv);
    }

    validate(responseBody, schema) {

        const validate = this.ajv.compile(schema);

        const isValid = validate(responseBody);

        return {
            isValid,
            errors: validate.errors
        };
    }
}

module.exports = { SchemaValidator };
