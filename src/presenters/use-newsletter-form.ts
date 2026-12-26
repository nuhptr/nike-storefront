import { useStore } from "@nanostores/react"
import { type ChangeEvent, type FocusEvent, type SubmitEvent, useId, useRef, useState } from "react"
import { newsletterPresenter } from "@presenters/newsletter.presenter"

/**
 * React binding hook connecting `SubscribeFormIsland` to `newsletterPresenter` (MVP).
 * Manages post-interaction HTML5 validity state (`:user-invalid` + ARIA synchronization)
 * while delegating subscription execution to `newsletterPresenter`.
 */
export function useNewsletterForm() {
    const emailAddress = useStore(newsletterPresenter.$email)
    const status = useStore(newsletterPresenter.$status)
    const feedbackMessage = useStore(newsletterPresenter.$feedback)

    const [hasInteracted, setHasInteracted] = useState(false)
    const [isFieldInvalid, setIsFieldInvalid] = useState(false)
    const emailInputRef = useRef<HTMLInputElement>(null)

    const inputElementId = useId()
    const hintElementId = useId()
    const errorElementId = useId()

    const synchronizeValidation = (
        inputElement: HTMLInputElement | null,
        markInteracted: boolean,
    ) => {
        if (!inputElement) return
        if (markInteracted) setHasInteracted(true)
        setIsFieldInvalid((markInteracted || hasInteracted) && !inputElement.validity.valid)
    }

    const handleEmailChange = (changeEvent: ChangeEvent<HTMLInputElement>) => {
        newsletterPresenter.setEmail(changeEvent.target.value)
        if (hasInteracted) synchronizeValidation(changeEvent.currentTarget, false)
    }

    const handleEmailBlur = (blurEvent: FocusEvent<HTMLInputElement>) => {
        synchronizeValidation(blurEvent.currentTarget, true)
    }

    const handleFormSubmit = async (submitEvent: SubmitEvent<HTMLFormElement>) => {
        submitEvent.preventDefault()
        const formElement = submitEvent.currentTarget
        const inputElement = emailInputRef.current

        if (inputElement && !inputElement.validity.valid) {
            setHasInteracted(true)
            setIsFieldInvalid(true)
            inputElement.focus()
            return
        }

        const isSubscribed = await newsletterPresenter.submit()
        if (isSubscribed) {
            formElement.reset()
            setHasInteracted(false)
            setIsFieldInvalid(false)
            return
        }

        setHasInteracted(true)
        setIsFieldInvalid(true)
    }

    const showError = isFieldInvalid || status === "error"
    const describedByIds = showError ? `${hintElementId} ${errorElementId}` : hintElementId

    return {
        emailAddress,
        status,
        feedbackMessage,
        emailInputRef,
        inputElementId,
        hintElementId,
        errorElementId,
        showError,
        describedByIds,
        handleEmailChange,
        handleEmailBlur,
        handleFormSubmit,
    }
}
