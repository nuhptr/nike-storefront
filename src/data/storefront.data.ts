import type { IStorefrontModel, IStorefrontRepository } from "@models/storefront.model"
import {
    STOREFRONT_HERO_SHOES,
    STOREFRONT_POPULAR_PRODUCTS,
    STOREFRONT_STATISTICS,
} from "./catalog.data"
import { STOREFRONT_CUSTOMER_REVIEWS, STOREFRONT_SERVICES } from "./engagement.data"
import {
    STOREFRONT_FOOTER_GROUPS,
    STOREFRONT_META,
    STOREFRONT_NAV_LINKS,
    STOREFRONT_SOCIAL_LINKS,
} from "./navigation.data"

/**
 * Assembled static storefront dataset implementing `IStorefrontModel`.
 */
export const STOREFRONT_DATA: IStorefrontModel = {
    meta: STOREFRONT_META,
    navLinks: STOREFRONT_NAV_LINKS,
    heroShoes: STOREFRONT_HERO_SHOES,
    statistics: STOREFRONT_STATISTICS,
    popularProducts: STOREFRONT_POPULAR_PRODUCTS,
    services: STOREFRONT_SERVICES,
    customerReviews: STOREFRONT_CUSTOMER_REVIEWS,
    footerLinkGroups: STOREFRONT_FOOTER_GROUPS,
    socialLinks: STOREFRONT_SOCIAL_LINKS,
}

/**
 * Concrete static repository implementing `IStorefrontRepository` (DIP & LSP).
 * Supplies the bundled storefront dataset to `StorefrontPresenter` without coupling
 * the presentation layer to concrete data modules.
 */
export class StaticStorefrontRepository implements IStorefrontRepository {
    /**
     * Creates a static repository backed by an immutable `IStorefrontModel` snapshot.
     *
     * @param storefrontDataset - Immutable storefront dataset; defaults to `STOREFRONT_DATA`.
     */
    constructor(private readonly storefrontDataset: IStorefrontModel = STOREFRONT_DATA) {}

    /**
     * Returns the immutable storefront dataset for presentation.
     *
     * @returns Aggregate `IStorefrontModel` record.
     */
    getStorefrontData(): IStorefrontModel {
        return this.storefrontDataset
    }
}

/** Default singleton repository instance used by `createStorefrontPresenter`. */
export const defaultStorefrontRepository: IStorefrontRepository = new StaticStorefrontRepository()
