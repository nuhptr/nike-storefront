import type { INewsletterService, SubscriptionResult } from "@models/newsletter.model"

/** Standard email format validation pattern used by `LocalNewsletterService`. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Default client-side implementation of `INewsletterService` (DIP & LSP).
 * Validates email formatting and returns a typed confirmation or error payload.
 */
export class LocalNewsletterService implements INewsletterService {
    /**
     * Normalizes and validates an email address for newsletter sign-up.
     *
     * @param emailAddress - Email address submitted by the visitor.
     * @returns A typed `SubscriptionResult` indicating success or validation failure.
     */
    async subscribe(emailAddress: string): Promise<SubscriptionResult> {
        const normalizedEmail = emailAddress.trim().toLowerCase()

        if (!EMAIL_PATTERN.test(normalizedEmail)) {
            return {
                isSuccess: false,
                message: "Enter an email address in the format you@example.com.",
            }
        }

        return {
            isSuccess: true,
            message: `Thanks! ${normalizedEmail} has been added to our Summer Drop alerts.`,
        }
    }
}
