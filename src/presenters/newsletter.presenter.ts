import { atom, type ReadableAtom } from "nanostores"
import { LocalNewsletterService } from "@data/newsletter.service"
import type { INewsletterService, SubscriptionStatus } from "@models/storefront.model"

/**
 * Reactive Presenter contract for the newsletter subscription island (MVP & DIP).
 */
export interface NewsletterPresenter {
    /** Current email input value. */
    readonly $email: ReadableAtom<string>
    /** Current submission lifecycle status. */
    readonly $status: ReadableAtom<SubscriptionStatus>
    /** User-facing confirmation or error feedback message. */
    readonly $feedback: ReadableAtom<string>
    /**
     * Updates the email field value and clears stale submission feedback.
     *
     * @param emailValue - Latest email string entered by the visitor.
     */
    setEmail(emailValue: string): void
    /**
     * Submits the current email address to the injected `INewsletterService`.
     *
     * @returns A promise resolving to `true` on success or `false` on validation failure.
     */
    submit(): Promise<boolean>
    /** Resets email, status, and feedback back to their initial idle state. */
    reset(): void
}

/**
 * Creates a `NewsletterPresenter` bound to an injected `INewsletterService` (DIP).
 *
 * @param newsletterService - Newsletter backend port; defaults to `LocalNewsletterService`.
 * @returns A Nano Stores-backed `NewsletterPresenter`.
 */
export function createNewsletterPresenter(
    newsletterService: INewsletterService = new LocalNewsletterService(),
): NewsletterPresenter {
    const $email = atom<string>("")
    const $status = atom<SubscriptionStatus>("idle")
    const $feedback = atom<string>("")

    return {
        $email,
        $status,
        $feedback,
        setEmail(emailValue: string) {
            $email.set(emailValue)
            if ($status.get() !== "idle") {
                $status.set("idle")
                $feedback.set("")
            }
        },
        async submit(): Promise<boolean> {
            $status.set("submitting")
            const subscriptionResult = await newsletterService.subscribe($email.get())
            $status.set(subscriptionResult.isSuccess ? "success" : "error")
            $feedback.set(subscriptionResult.message)
            if (subscriptionResult.isSuccess) {
                $email.set("")
            }
            return subscriptionResult.isSuccess
        },
        reset() {
            $email.set("")
            $status.set("idle")
            $feedback.set("")
        },
    }
}

/** Shared singleton Presenter instance consumed by `SubscribeFormIsland`. */
export const newsletterPresenter: NewsletterPresenter = createNewsletterPresenter()
