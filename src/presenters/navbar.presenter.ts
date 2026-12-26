import { atom, type ReadableAtom } from "nanostores"

/**
 * Reactive Presenter contract controlling the responsive mobile navigation sheet (MVP).
 */
export interface NavbarPresenter {
    /** Reactive boolean atom indicating whether the mobile navigation sheet is open. */
    readonly $isMenuOpen: ReadableAtom<boolean>
    /** Opens the mobile navigation sheet. */
    openMenu(): void
    /** Closes the mobile navigation sheet. */
    closeMenu(): void
    /**
     * Explicitly sets the visibility state of the mobile navigation sheet.
     *
     * @param isOpen - Desired drawer visibility state.
     */
    setMenuOpen(isOpen: boolean): void
}

/**
 * Creates a Nano Stores-backed `NavbarPresenter` instance.
 *
 * @returns A `NavbarPresenter` exposing reactive visibility state and commands.
 */
export function createNavbarPresenter(): NavbarPresenter {
    const $isMenuOpen = atom<boolean>(false)

    return {
        $isMenuOpen,
        openMenu() {
            $isMenuOpen.set(true)
        },
        closeMenu() {
            $isMenuOpen.set(false)
        },
        setMenuOpen(isOpen: boolean) {
            $isMenuOpen.set(isOpen)
        },
    }
}

/** Shared singleton Presenter instance consumed by `NavbarIsland`. */
export const navbarPresenter: NavbarPresenter = createNavbarPresenter()
