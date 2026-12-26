/**
 * Aggregate storefront domain model and repository port contracts (SRP, ISP, & DIP).
 * Re-exports granular domain interfaces so consumers import from one cohesive model entry point.
 */
import type {
    CustomerReview,
    Product,
    ServiceHighlight,
    ShoeVariant,
    StoreStatistic,
} from "./catalog.model"
import type { FooterLinkGroup, NavLink, SiteMeta, SocialLink } from "./navigation.model"

export type {
    CustomerReview,
    Product,
    ServiceHighlight,
    ShoeVariant,
    StoreStatistic,
} from "./catalog.model"
export type {
    FooterLinkGroup,
    FooterLinkItem,
    NavLink,
    SiteMeta,
    SocialLink,
} from "./navigation.model"
export type { INewsletterService, SubscriptionResult, SubscriptionStatus } from "./newsletter.model"

/**
 * Aggregate immutable model contract for the Nike Storefront landing page (ISP & DIP).
 */
export interface IStorefrontModel {
    /** Document SEO and head metadata. */
    readonly meta: SiteMeta
    /** Top-level header navigation links. */
    readonly navLinks: readonly NavLink[]
    /** Selectable sneaker variants for the Hero showcase. */
    readonly heroShoes: readonly ShoeVariant[]
    /** Brand metrics displayed in the Hero section. */
    readonly statistics: readonly StoreStatistic[]
    /** Featured footwear catalog items. */
    readonly popularProducts: readonly Product[]
    /** Storefront service guarantee highlights. */
    readonly services: readonly ServiceHighlight[]
    /** Customer testimonials. */
    readonly customerReviews: readonly CustomerReview[]
    /** Grouped navigation columns in the footer. */
    readonly footerLinkGroups: readonly FooterLinkGroup[]
    /** Social media links in the footer. */
    readonly socialLinks: readonly SocialLink[]
}

/**
 * Repository port contract for loading storefront domain data (DIP & LSP).
 * Presenters depend on this abstraction rather than concrete static datasets or remote APIs.
 */
export interface IStorefrontRepository {
    /**
     * Retrieves the complete immutable storefront dataset for presentation.
     *
     * @returns Immutable `IStorefrontModel` aggregate.
     */
    getStorefrontData(): IStorefrontModel
}
