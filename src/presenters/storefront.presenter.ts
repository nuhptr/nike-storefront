import { defaultStorefrontRepository } from "@data/storefront.data"
import type {
    CustomerReview,
    FooterLinkGroup,
    IStorefrontModel,
    IStorefrontRepository,
    NavLink,
    Product,
    ServiceHighlight,
    ShoeVariant,
    SiteMeta,
    SocialLink,
    StoreStatistic,
} from "@models/storefront.model"

/**
 * Presentation layer Presenter for the Nike Storefront landing page (MVP + DIP + ISP).
 * Queries an injected `IStorefrontRepository` and exposes narrow, view-ready slices for each section.
 */
export class StorefrontPresenter {
    private readonly storefrontData: IStorefrontModel

    /**
     * Creates a `StorefrontPresenter` bound to an injected `IStorefrontRepository`.
     *
     * @param storefrontRepository - Repository abstraction supplying storefront domain data.
     */
    constructor(storefrontRepository: IStorefrontRepository) {
        this.storefrontData = storefrontRepository.getStorefrontData()
    }

    /** Document-level SEO and head metadata slice for `BaseLayout`. */
    get meta(): SiteMeta {
        return this.storefrontData.meta
    }

    /** Narrow props slice for the `NavbarIsland` component. */
    get navbar(): { readonly navLinks: readonly NavLink[] } {
        return { navLinks: this.storefrontData.navLinks }
    }

    /** Narrow props slice for `HeroSection`. */
    get hero(): {
        readonly shoes: readonly ShoeVariant[]
        readonly statistics: readonly StoreStatistic[]
    } {
        return {
            shoes: this.storefrontData.heroShoes,
            statistics: this.storefrontData.statistics,
        }
    }

    /** Narrow props slice for `PopularProductsSection`. */
    get popularProducts(): { readonly products: readonly Product[] } {
        return { products: this.storefrontData.popularProducts }
    }

    /** Narrow props slice for `ServicesSection`. */
    get services(): { readonly services: readonly ServiceHighlight[] } {
        return { services: this.storefrontData.services }
    }

    /** Narrow props slice for `CustomerReviewsSection`. */
    get customerReviews(): { readonly reviews: readonly CustomerReview[] } {
        return { reviews: this.storefrontData.customerReviews }
    }

    /** Narrow props slice for `FooterSection`. */
    get footer(): {
        readonly footerLinkGroups: readonly FooterLinkGroup[]
        readonly socialLinks: readonly SocialLink[]
    } {
        return {
            footerLinkGroups: this.storefrontData.footerLinkGroups,
            socialLinks: this.storefrontData.socialLinks,
        }
    }
}

/**
 * Factory function instantiating `StorefrontPresenter` with an injectable repository (OCP & DIP).
 *
 * @param storefrontRepository - Optional `IStorefrontRepository`; defaults to `defaultStorefrontRepository`.
 * @returns Configured `StorefrontPresenter` instance.
 */
export function createStorefrontPresenter(
    storefrontRepository: IStorefrontRepository = defaultStorefrontRepository,
): StorefrontPresenter {
    return new StorefrontPresenter(storefrontRepository)
}
