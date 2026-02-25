/**
 * product controller
 */

import { factories } from "@strapi/strapi";

const collectionName = "api::product.product";

export default factories.createCoreController(collectionName, ({ strapi }) => ({
  async find(ctx) {
    const { entityService } = strapi;

    const items = await entityService.findMany(collectionName, {
      populate: {
        category: { fields: ["id", "name"] },
      },
    });

    return items;
  },
}));
