import { Menu } from "lucide-react"
import type { NavLink } from "@models/storefront.model"
import { buttonVariants } from "@views/components/ui/button"
import { mergeClasses } from "@views/components/ui/merge-classes"
import { Separator } from "@views/components/ui/separator"
import {
    Sheet,
    SheetClose,
    SheetDescription,
    SheetPopup,
    SheetTitle,
    SheetTrigger,
} from "@views/components/ui/sheet"

/** Props accepted by `MobileNavSheet`. */
interface MobileNavSheetProps {
    /** Navigation links rendered inside the mobile drawer. */
    readonly navLinks: readonly NavLink[]
    /** Current drawer visibility state controlled by `NavbarPresenter`. */
    readonly isMenuOpen: boolean
    /** Callback fired whenever the drawer open state changes. */
    readonly onOpenChange: (isOpen: boolean) => void
}

/**
 * Slide-over mobile navigation drawer built on Base UI `Sheet` (SRP).
 * Composes `<a href>` directly into `SheetClose` so tapping a link navigates and closes the drawer.
 *
 * @param props - Navigation items and controlled visibility handlers.
 */
export function MobileNavSheet({ navLinks, isMenuOpen, onOpenChange }: MobileNavSheetProps) {
    return (
        <div className="lg:hidden">
            <Sheet open={isMenuOpen} onOpenChange={onOpenChange}>
                <SheetTrigger
                    aria-label="Open navigation menu"
                    aria-expanded={isMenuOpen}
                    className={mergeClasses(buttonVariants({ variant: "outline", size: "icon" }))}>
                    <Menu className="size-5" aria-hidden="true" />
                </SheetTrigger>

                <SheetPopup aria-label="Mobile navigation">
                    <div className="flex flex-col gap-1 pr-10">
                        <SheetTitle>Nike Storefront</SheetTitle>
                        <SheetDescription>
                            Explore new drops and summer collections.
                        </SheetDescription>
                    </div>

                    <Separator className="my-5" />

                    <nav aria-label="Mobile links" className="flex flex-col gap-2">
                        {navLinks.map((navigationLink) => (
                            <SheetClose
                                key={navigationLink.href}
                                render={
                                    <a
                                        href={navigationLink.href}
                                        className="rounded-xl px-3.5 py-2.5 text-base font-medium text-foreground transition-colors hover:bg-accent">
                                        {navigationLink.label}
                                    </a>
                                }
                            />
                        ))}
                    </nav>

                    <div className="mt-auto flex flex-col gap-3 pt-6">
                        <SheetClose
                            render={
                                <a
                                    href="#products"
                                    className={mergeClasses(
                                        buttonVariants({ variant: "default", size: "default" }),
                                        "w-full",
                                    )}>
                                    Explore now
                                </a>
                            }
                        />
                        <SheetClose
                            render={
                                <a
                                    href="#contact-us"
                                    className={mergeClasses(
                                        buttonVariants({ variant: "outline", size: "default" }),
                                        "w-full",
                                    )}>
                                    Sign in
                                </a>
                            }
                        />
                    </div>
                </SheetPopup>
            </Sheet>
        </div>
    )
}
