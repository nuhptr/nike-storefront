/**
 * Footwear catalog, storefront metrics, service guarantees, and customer review models (SRP & ISP).
 */

/** Selectable hero sneaker colorway displayed in the interactive showcase. */
export interface ShoeVariant {
    /** Unique variant identifier. */
    readonly id: number
    /** Sneaker model name. */
    readonly name: string
    /** Colorway edition title. */
    readonly colorway: string
    /** Public path to the thumbnail preview image. */
    readonly thumbnail: string
    /** Public path to the high-resolution hero showcase image. */
    readonly bigShoe: string
}

/** Catalog sneaker item displayed in the Popular Products section. */
export interface Product {
    /** Unique product identifier. */
    readonly id: number
    /** Public path to the product illustration or photo. */
    readonly imgURL: string
    /** Display name of the shoe. */
    readonly name: string
    /** Footwear category label (e.g., Basketball, Running). */
    readonly category: string
    /** Formatted retail price string. */
    readonly price: string
    /** Average customer rating on a 5-point scale. */
    readonly rating: number
    /** Optional merchandising badge (e.g., Best Seller, New Drop). */
    readonly badge?: string
}

/** Key storefront metric highlighted in the Hero section. */
export interface StoreStatistic {
    /** Formatted metric figure (e.g., `250k+`). */
    readonly value: string
    /** Short metric label (e.g., `Customers`). */
    readonly label: string
}

/** Value-proposition card rendered in the Services section. */
export interface ServiceHighlight {
    /** Unique service card identifier. */
    readonly id: number
    /** Public path to the service icon SVG. */
    readonly iconSrc: string
    /** Service headline. */
    readonly label: string
    /** Supporting service explanation. */
    readonly subtext: string
}

/** Customer testimonial item rendered in the Customer Reviews section. */
export interface CustomerReview {
    /** Unique review identifier. */
    readonly id: number
    /** Public path to the customer avatar image. */
    readonly imgURL: string
    /** Reviewer full name. */
    readonly customerName: string
    /** Reviewer persona or title. */
    readonly role: string
    /** Numerical star rating out of 5. */
    readonly rating: number
    /** Testimonial quote text. */
    readonly feedback: string
}
