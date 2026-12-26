/**
 * Navigation, metadata, and footer domain model contracts (SRP & ISP).
 */

/** Document-level SEO and head metadata configuration. */
export interface SiteMeta {
    /** Page title rendered in the browser tab and search results. */
    readonly title: string
    /** Meta description summarizing the storefront page. */
    readonly description: string
    /** Comma-separated SEO keywords. */
    readonly keywords: string
    /** Document author attribution. */
    readonly author: string
}

/** Single navigation link entry rendered in the header and mobile sheet. */
export interface NavLink {
    /** Anchor or route destination URL. */
    readonly href: string
    /** Human-readable link label. */
    readonly label: string
}

/** Single footer link item inside a grouped footer column. */
export interface FooterLinkItem {
    /** Unique identifier within the link group. */
    readonly id: number
    /** Visible anchor text. */
    readonly name: string
    /** Target URL, anchor, `mailto:`, or `tel:` link. */
    readonly href: string
}

/** Grouped column of related links rendered in the footer. */
export interface FooterLinkGroup {
    /** Unique column identifier. */
    readonly id: number
    /** Column heading label. */
    readonly title: string
    /** Ordered list of links in this column. */
    readonly links: readonly FooterLinkItem[]
}

/** Social media profile icon link rendered in the footer. */
export interface SocialLink {
    /** Unique social link identifier. */
    readonly id: number
    /** Public path to the social network SVG icon. */
    readonly iconSrc: string
    /** Accessible label for screen readers. */
    readonly label: string
    /** External profile destination URL. */
    readonly href: string
}
