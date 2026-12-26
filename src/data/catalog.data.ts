import type { Product, ShoeVariant, StoreStatistic } from "@models/catalog.model"

/**
 * Concrete static footwear catalog, hero showcase variants, and storefront metrics (SRP).
 */

/** Selectable sneaker colorways displayed in the interactive Hero showcase. */
export const STOREFRONT_HERO_SHOES: readonly ShoeVariant[] = [
    {
        id: 1,
        name: "Nike Air Max Pulse",
        colorway: "Crimson Ember",
        thumbnail: "/images/shoes/thumbnail-shoe1.svg",
        bigShoe: "/images/shoes/big-shoe1.png",
    },
    {
        id: 2,
        name: "Nike Zoom Pegasus",
        colorway: "Coral Velocity",
        thumbnail: "/images/shoes/thumbnail-shoe2.svg",
        bigShoe: "/images/shoes/big-shoe2.png",
    },
    {
        id: 3,
        name: "Nike Infinity Run",
        colorway: "Midnight Volt",
        thumbnail: "/images/shoes/thumbnail-shoe3.svg",
        bigShoe: "/images/shoes/big-shoe3.png",
    },
]

/** Brand scale metrics highlighted in the Hero section. */
export const STOREFRONT_STATISTICS: readonly StoreStatistic[] = [
    { value: "1k+", label: "Brands" },
    { value: "500+", label: "Shops" },
    { value: "250k+", label: "Customers" },
]

/** Featured footwear products displayed in the Popular Products grid. */
export const STOREFRONT_POPULAR_PRODUCTS: readonly Product[] = [
    {
        id: 1,
        imgURL: "/images/shoes/shoe4.svg",
        name: "Nike Air Jordan-01",
        category: "Basketball",
        price: "$200.20",
        rating: 4.8,
        badge: "Best Seller",
    },
    {
        id: 2,
        imgURL: "/images/shoes/shoe5.svg",
        name: "Nike Air Jordan-10",
        category: "Lifestyle",
        price: "$210.20",
        rating: 4.7,
        badge: "New Drop",
    },
    {
        id: 3,
        imgURL: "/images/shoes/shoe6.svg",
        name: "Nike Air Jordan-100",
        category: "Running",
        price: "$220.20",
        rating: 4.9,
    },
    {
        id: 4,
        imgURL: "/images/shoes/shoe7.svg",
        name: "Nike Air Jordan-001",
        category: "Training",
        price: "$230.20",
        rating: 4.6,
        badge: "Limited",
    },
]
