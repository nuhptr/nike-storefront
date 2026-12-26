import { AlertCircle, CheckCircle2 } from "lucide-react"
import type { SubscriptionStatus } from "@models/storefront.model"

/** Props accepted by `SubscribeFormFeedback`. */
interface SubscribeFormFeedbackProps {
    /** Unique DOM ID linking the inline error message to the input via `aria-describedby`. */
    readonly errorElementId: string
    /** Whether inline validation or server error text should be displayed. */
    readonly showError: boolean
    /** Current submission lifecycle status from `NewsletterPresenter`. */
    readonly status: SubscriptionStatus
    /** Confirmation or validation message returned by `NewsletterPresenter`. */
    readonly feedbackMessage: string
}

/**
 * Accessible inline validation and live-region confirmation feedback for `SubscribeFormIsland` (SRP).
 *
 * @param props - Error state, submission status, and screen-reader feedback message.
 */
export function SubscribeFormFeedback({
    errorElementId,
    showError,
    status,
    feedbackMessage,
}: SubscribeFormFeedbackProps) {
    return (
        <>
            {showError && (
                <p
                    id={errorElementId}
                    className="mt-1 flex items-center gap-1.5 text-sm text-destructive">
                    <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                    <span>
                        {feedbackMessage ||
                            "Error: Enter an email address in the format you@example.com."}
                    </span>
                </p>
            )}

            <div aria-live="polite" className="min-h-6">
                {status === "success" && feedbackMessage && (
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                        <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                        <span>{feedbackMessage}</span>
                    </p>
                )}
            </div>
        </>
    )
}
