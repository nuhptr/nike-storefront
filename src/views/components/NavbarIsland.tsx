import { useStore } from "@nanostores/react"
import type { NavLink } from "@models/storefront.model"
import { navbarPresenter } from "@presenters/navbar.presenter"
import { MobileNavSheet } from "@views/components/MobileNavSheet"
import { buttonVariants } from "@views/components/ui/button"
import { mergeClasses } from "@views/components/ui/merge-classes"

/** Props accepted by `NavbarIsland`. */
interface NavbarIslandProps {
    /** Primary navigation links supplied by `StorefrontPresenter.navbar`. */
    readonly navLinks: readonly NavLink[]
}

/**
 * Interactive top navigation bar binding drawer visibility to `navbarPresenter` (MVP).
 * Renders desktop navigation links and delegates mobile drawer rendering to `MobileNavSheet`.
 *
 * @param props - Navigation link items to render across desktop and mobile views.
 */
export function NavbarIsland({ navLinks }: NavbarIslandProps) {
    /** Subscribes to the shared `navbarPresenter` Nano Store controlling mobile sheet visibility. */
    const isMenuOpen = useStore(navbarPresenter.$isMenuOpen)

    return (
        <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/85 backdrop-blur-md">
            <nav
                aria-label="Primary navigation"
                className="storefront-container flex h-20 items-center justify-between px-6 sm:px-12 lg:px-16">
                <a
                    href="#home"
                    className="inline-flex items-center rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
                    <img
                        src="/images/brand/header-logo.svg"
                        alt="Nike Storefront home"
                        width={130}
                        height={29}
                        loading="eager"
                        className="h-7 w-auto"
                    />
                </a>

                <ul className="hidden items-center gap-10 lg:flex">
                    {navLinks.map((navigationLink) => (
                        <li key={navigationLink.href}>
                            <a
                                href={navigationLink.href}
                                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none">
                                {navigationLink.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="hidden items-center gap-3 lg:flex">
                    <a
                        href="#contact-us"
                        className={mergeClasses(buttonVariants({ variant: "ghost", size: "sm" }))}>
                        Sign in
                    </a>
                    <a
                        href="#products"
                        className={mergeClasses(
                            buttonVariants({ variant: "default", size: "sm" }),
                        )}>
                        Explore now
                    </a>
                </div>

                <MobileNavSheet
                    navLinks={navLinks}
                    isMenuOpen={isMenuOpen}
                    onOpenChange={(isOpen) => navbarPresenter.setMenuOpen(isOpen)}
                />
            </nav>
        </header>
    )
}
