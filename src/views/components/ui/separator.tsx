import { Separator as BaseSeparator } from "@base-ui/react/separator"
import type * as React from "react"
import { mergeClasses } from "@views/components/ui/merge-classes"

/**
 * Accessible horizontal or vertical divider built on `@base-ui/react/separator`.
 *
 * @param props - Base UI separator attributes including `orientation`.
 */
export function Separator({
    className,
    orientation = "horizontal",
    ...props
}: React.ComponentProps<typeof BaseSeparator>) {
    return (
        <BaseSeparator
            data-slot="separator"
            orientation={orientation}
            className={mergeClasses(
                "shrink-0 bg-border",
                orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
                className,
            )}
            {...props}
        />
    )
}
