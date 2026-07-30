
const Joi = require("joi");

const studentSchema = Joi.object({

    name: Joi.string()
        .min(3)
        .max(50)
        .required(),

    age: Joi.number()
        .integer()
        .min(1)
        .max(120)
        .required(),

    city: Joi.string()
        .min(2)
        .max(100)
        .required(),

    photo: Joi.string().optional()

});

module.exports = studentSchema;