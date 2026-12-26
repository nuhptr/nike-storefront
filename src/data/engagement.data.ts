import type { CustomerReview, ServiceHighlight } from "@models/catalog.model"

/**
 * Concrete static service guarantees and customer testimonial datasets (SRP).
 */

/** Storefront value-proposition cards displayed in the Services section. */
export const STOREFRONT_SERVICES: readonly ServiceHighlight[] = [
    {
        id: 1,
        iconSrc: "/icons/services/truck-fast.svg",
        label: "Free shipping",
        subtext: "Enjoy seamless shopping with our complimentary shipping service.",
    },
    {
        id: 2,
        iconSrc: "/icons/services/shield-tick.svg",
        label: "Secure Payment",
        subtext: "Experience worry-free transactions with our secure payment options.",
    },
    {
        id: 3,
        iconSrc: "/icons/services/support.svg",
        label: "Love to help you",
        subtext: "Our dedicated team is here to assist you every step of the way.",
    },
]

/** Verified buyer testimonials displayed in the Customer Reviews section. */
export const STOREFRONT_CUSTOMER_REVIEWS: readonly CustomerReview[] = [
    {
        id: 1,
        imgURL: "/images/customers/customer1.jpeg",
        customerName: "Morich Brown",
        role: "Marathon Runner",
        rating: 4.9,
        feedback:
            "The attention to detail and the quality of the product exceeded my expectations. Highly recommended!",
    },
    {
        id: 2,
        imgURL: "/images/customers/customer2.svg",
        customerName: "Lota Mongeskar",
        role: "Sneaker Collector",
        rating: 4.8,
        feedback:
            "The product not only met but exceeded my expectations. I'll definitely be a returning customer!",
    },
]
