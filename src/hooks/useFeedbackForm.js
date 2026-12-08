import { useCallback, useMemo, useState } from 'react'
import { validateFeedbackField, validateFeedbackForm } from '../utils/validation.js'

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
}

const INITIAL_ERRORS = {
  name: '',
  email: '',
  message: '',
}

export function useFeedbackForm() {
  const [feedbackForm, setFeedbackForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState(INITIAL_ERRORS)
  const [touched, setTouched] = useState({ name: false, email: false, message: false })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [lastSubmittedName, setLastSubmittedName] = useState('')

  const onChangeFeedback = useCallback((field, value) => {
    setFeedbackForm(prev => ({ ...prev, [field]: value }))
    setTouched(prev => ({ ...prev, [field]: true }))
    setErrors(prev => ({ ...prev, [field]: validateFeedbackField(field, value) }))
    setIsSubmitted(false)
  }, [])

  const onBlurFeedback = useCallback(
    field => {
      setTouched(prev => ({ ...prev, [field]: true }))
      setErrors(prev => ({ ...prev, [field]: validateFeedbackField(field, feedbackForm[field]) }))
    },
    [feedbackForm],
  )

  const validation = useMemo(() => validateFeedbackForm(feedbackForm), [feedbackForm])

  const onSubmitFeedback = useCallback(
    event => {
      event.preventDefault()
      const result = validateFeedbackForm(feedbackForm)
      setTouched({ name: true, email: true, message: true })
      setErrors(result.errors)

      if (!result.isValid) return false

      setLastSubmittedName(feedbackForm.name.trim())
      setIsSubmitted(true)
      setFeedbackForm(INITIAL_FORM)
      setErrors(INITIAL_ERRORS)
      setTouched({ name: false, email: false, message: false })
      return true
    },
    [feedbackForm],
  )

  const onResetFeedback = useCallback(() => {
    setFeedbackForm(INITIAL_FORM)
    setErrors(INITIAL_ERRORS)
    setTouched({ name: false, email: false, message: false })
    setIsSubmitted(false)
    setLastSubmittedName('')
  }, [])

  return {
    feedbackForm,
    errors,
    touched,
    isValid: validation.isValid,
    isSubmitted,
    lastSubmittedName,
    onChangeFeedback,
    onBlurFeedback,
    onSubmitFeedback,
    onResetFeedback,
  }
}
