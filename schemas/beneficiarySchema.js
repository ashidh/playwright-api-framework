
const beneficiarySchema = {
    type: 'object',

    required: [
        'beneficiaryId',
        'beneficiaryName',
        'bankName',
        'currency',
        'status'
    ],

    properties: {
        beneficiaryId: {
            type: 'number'
        },

        beneficiaryName: {
            type: 'string'
        },

        bankName: {
            type: 'string'
        },

        currency: {
            type: 'string'
        },

        status: {
            type: 'string',
            enum: ['ACTIVE', 'INACTIVE']
        }
    },

    additionalProperties: false
};

module.exports = { beneficiarySchema };
