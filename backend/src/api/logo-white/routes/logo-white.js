'use strict';

/**
 * logo-white router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::logo-white.logo-white', {
  only: ['find', 'findOne'],
  config: {
    find: {
      auth: false,
      policies: [],
    },
    findOne: {
      auth: false,
      policies: [],
    },
  },
});
