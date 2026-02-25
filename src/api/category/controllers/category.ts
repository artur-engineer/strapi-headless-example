/**
 * category controller
 */

import { factories } from '@strapi/strapi';

const collectionName = "api::category.category";
export default factories.createCoreController(collectionName, ({ strapi }) => ({
    async find(ctx) {
        const { entityService } = strapi;

        const items = await entityService.findMany(collectionName, {});

        return items;
    }
}));