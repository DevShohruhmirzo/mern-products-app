
const Joi = require("joi")

const productSchema = Joi.object({
    title: Joi.string().min(3).required(),
    price: Joi.number().required(),
    img: Joi.string().uri().required(),
    desc: Joi.string().min(5).required()
});

module.exports = productSchema;









