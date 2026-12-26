/**
 * Newsletter subscription domain contracts and service port (DIP & LSP).
 */

/** Lifecycle status of the newsletter subscription form. */
export type SubscriptionStatus = "idle" | "submitting" | "success" | "error"

/** Outcome returned by an `INewsletterService.subscribe` call. */
export interface SubscriptionResult {
    /** Indicates whether the subscription succeeded. */
    readonly isSuccess: boolean
    /** User-facing confirmation or validation error message. */
    readonly message: string
}

/**
 * Port contract for newsletter subscription backends (DIP & LSP).
 * Any concrete transport (local validator, REST API, serverless endpoint)
 * can implement this interface without modifying `NewsletterPresenter`.
 */
export interface INewsletterService {
    /**
     * Validates and submits an email address for newsletter updates.
     *
     * @param emailAddress - Raw email address entered by the visitor.
     * @returns A promise resolving to the typed subscription result.
     */
    subscribe(emailAddress: string): Promise<SubscriptionResult>
}
