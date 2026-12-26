import type { FooterLinkGroup, NavLink, SiteMeta, SocialLink } from "@models/navigation.model"

/**
 * Concrete static SEO metadata, header navigation, and footer link datasets (SRP).
 */

/** Document-level SEO and head metadata for Nike Storefront. */
export const STOREFRONT_META: SiteMeta = {
    title: "Nike Storefront | New Arrival Shoes",
    description:
        "Discover stylish Nike arrivals, quality comfort, and innovation for your active life.",
    keywords: "nike, astro, tailwindcss, base-ui, mvp, solid, shoes, storefront",
    author: "Adi Nugraha Putra",
}

/** Primary header navigation links rendered across desktop and mobile drawers. */
export const STOREFRONT_NAV_LINKS: readonly NavLink[] = [
    { href: "#home", label: "Home" },
    { href: "#products", label: "Products" },
    { href: "#about-us", label: "About Us" },
    { href: "#contact-us", label: "Contact Us" },
]

/** Grouped link columns rendered in the site footer. */
export const STOREFRONT_FOOTER_GROUPS: readonly FooterLinkGroup[] = [
    {
        id: 1,
        title: "Products",
        links: [
            { id: 1, name: "Air Force 1", href: "#products" },
            { id: 2, name: "Air Max 1", href: "#products" },
            { id: 3, name: "Air Jordan 1", href: "#products" },
            { id: 4, name: "Air Force 2", href: "#products" },
            { id: 5, name: "Nike Waffle Racer", href: "#products" },
            { id: 6, name: "Nike Cortez", href: "#products" },
        ],
    },
    {
        id: 2,
        title: "Help",
        links: [
            { id: 1, name: "About us", href: "#about-us" },
            { id: 2, name: "FAQs", href: "#contact-us" },
            { id: 3, name: "How it works", href: "#about-us" },
            { id: 4, name: "Privacy policy", href: "#home" },
            { id: 5, name: "Payment policy", href: "#home" },
        ],
    },
    {
        id: 3,
        title: "Get in touch",
        links: [
            { id: 1, name: "customer@nike.com", href: "mailto:customer@nike.com" },
            { id: 2, name: "+92554862354", href: "tel:+92554862354" },
        ],
    },
]

/** External social profile links rendered in the footer brand column. */
export const STOREFRONT_SOCIAL_LINKS: readonly SocialLink[] = [
    {
        id: 1,
        iconSrc: "/icons/social/facebook.svg",
        label: "Facebook",
        href: "https://facebook.com",
    },
    {
        id: 2,
        iconSrc: "/icons/social/twitter.svg",
        label: "X / Twitter",
        href: "https://x.com",
    },
    {
        id: 3,
        iconSrc: "/icons/social/instagram.svg",
        label: "Instagram",
        href: "https://instagram.com",
    },
]
