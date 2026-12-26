import { Send } from "lucide-react"
import { useNewsletterForm } from "@presenters/use-newsletter-form"
import { SubscribeFormFeedback } from "@views/components/SubscribeFormFeedback"
import { Button } from "@views/components/ui/button"
import { Input } from "@views/components/ui/input"

/**
 * Passive newsletter sign-up form island bound to `useNewsletterForm` / `newsletterPresenter` (MVP).
 * Renders accessible email input controls, submit trigger, and synchronized validation feedback.
 */
export function SubscribeFormIsland() {
    const formState = useNewsletterForm()

    return (
        <form onSubmit={formState.handleFormSubmit} noValidate className="w-full max-w-xl">
            <div className="flex flex-col gap-2">
                <label
                    htmlFor={formState.inputElementId}
                    className="text-sm font-semibold text-foreground">
                    Email address
                </label>
                <p id={formState.hintElementId} className="text-xs text-muted-foreground">
                    Format: you@example.com — we only send new drops and exclusive offers.
                </p>

                <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:rounded-full sm:border sm:border-border sm:bg-background sm:p-1.5 sm:shadow-xs sm:focus-within:border-ring sm:focus-within:ring-2 sm:focus-within:ring-ring/20">
                    <Input
                        ref={formState.emailInputRef}
                        id={formState.inputElementId}
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="subscribe@nike.com"
                        value={formState.emailAddress}
                        aria-invalid={formState.showError ? "true" : "false"}
                        aria-describedby={formState.describedByIds}
                        onChange={formState.handleEmailChange}
                        onBlur={formState.handleEmailBlur}
                        className={`newsletter-input sm:border-0 sm:bg-transparent sm:shadow-none sm:focus-visible:ring-0 ${
                            formState.showError ? "user-invalid-fallback" : ""
                        }`}
                    />

                    <Button
                        type="submit"
                        size="default"
                        disabled={formState.status === "submitting"}
                        className="w-full shrink-0 sm:w-auto">
                        <span>{formState.status === "submitting" ? "Joining..." : "Sign Up"}</span>
                        <Send className="size-4" aria-hidden="true" />
                    </Button>
                </div>

                <SubscribeFormFeedback
                    errorElementId={formState.errorElementId}
                    showError={formState.showError}
                    status={formState.status}
                    feedbackMessage={formState.feedbackMessage}
                />
            </div>
        </form>
    )
}
