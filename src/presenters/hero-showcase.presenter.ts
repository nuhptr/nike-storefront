import { atom, computed, type ReadableAtom } from "nanostores"
import type { ShoeVariant } from "@models/storefront.model"

/**
 * Reactive Presenter contract for the interactive Hero sneaker selector (MVP).
 */
export interface HeroShowcasePresenter {
    /** Available sneaker colorways displayed as thumbnail choice cards. */
    readonly variants: readonly ShoeVariant[]
    /** Reactive atom holding the currently selected shoe variant ID. */
    readonly $selectedShoeId: ReadableAtom<number>
    /** Derived reactive atom resolving the active `ShoeVariant` object. */
    readonly $activeShoe: ReadableAtom<ShoeVariant>
    /**
     * Selects a shoe variant by ID if it exists in `variants`.
     *
     * @param shoeVariantId - Target `ShoeVariant.id` to activate.
     */
    selectShoe(shoeVariantId: number): void
}

/**
 * Creates a framework-agnostic reactive Presenter for `HeroShowcaseIsland`.
 *
 * @param variants - Non-empty list of sneaker variants to switch between.
 * @returns A `HeroShowcasePresenter` backed by Nano Stores.
 * @throws {Error} When `variants` is empty.
 */
export function createHeroShowcasePresenter(
    variants: readonly ShoeVariant[],
): HeroShowcasePresenter {
    if (variants.length === 0) {
        throw new Error("HeroShowcasePresenter requires at least one shoe variant.")
    }

    const $selectedShoeId = atom<number>(variants[0].id)

    const $activeShoe = computed($selectedShoeId, (selectedShoeId) => {
        return variants.find((variant) => variant.id === selectedShoeId) ?? variants[0]
    })

    return {
        variants,
        $selectedShoeId,
        $activeShoe,
        selectShoe(shoeVariantId: number) {
            if (variants.some((variant) => variant.id === shoeVariantId)) {
                $selectedShoeId.set(shoeVariantId)
            }
        },
    }
}
