const Joi = require('joi');

const createCustomerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().allow('', null),
  company: Joi.string().allow('', null),
});

const updateCustomerSchema = Joi.object({
  name: Joi.string().min(2).max(100),
  email: Joi.string().email(),
  phone: Joi.string().allow('', null),
  company: Joi.string().allow('', null),
}).min(1);

module.exports = { createCustomerSchema, updateCustomerSchema };

