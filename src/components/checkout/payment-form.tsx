'use client'

import { useState, useCallback, useMemo } from 'react'
import { useTranslations } from 'next-intl'
import { Loader2, Lock, CreditCard, AlertCircle, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { formatPrice } from '@/lib/format'
import { useHydratedCurrency } from '@/stores/currency-store'

type CardBrand = 'visa' | 'mastercard' | 'amex' | 'discover' | 'unknown'

type PaymentFormProps = {
  amount: number
  onSubmit: (cardData: CardData) => Promise<void>
  disabled?: boolean
  error?: string | null
  success?: boolean
}

export type CardData = {
  cardNumber: string
  expiry: string
  cvc: string
  cardholderName: string
}

type FormFieldProps = {
  label: string
  id: string
  error?: string | null
  children: React.ReactNode
}

function FormField({ label, id, error, children }: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
      {error && (
        <p className="text-xs text-destructive">{error}</p>
      )}
    </div>
  )
}

/** Detect card brand from card number */
function detectCardBrand(cardNumber: string): CardBrand {
  const digits = cardNumber.replace(/\s/g, '')
  
  if (/^4/.test(digits)) return 'visa'
  if (/^5[1-5]/.test(digits) || /^2[2-7]/.test(digits)) return 'mastercard'
  if (/^3[47]/.test(digits)) return 'amex'
  if (/^6(?:011|5)/.test(digits)) return 'discover'
  
  return 'unknown'
}

/** Get card brand display info */
function getCardBrandInfo(brand: CardBrand): { label: string; icon: string } {
  switch (brand) {
    case 'visa':
      return { label: 'Visa', icon: '💳' }
    case 'mastercard':
      return { label: 'Mastercard', icon: '💳' }
    case 'amex':
      return { label: 'American Express', icon: '💳' }
    case 'discover':
      return { label: 'Discover', icon: '💳' }
    default:
      return { label: '', icon: '' }
  }
}

/** Format card number with spaces */
function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, '')
  const groups = digits.match(/.{1,4}/g)
  return groups ? groups.join(' ') : ''
}

/** Format expiry date as MM/YY */
function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '')
  
  if (digits.length >= 2) {
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}`
  }
  
  return digits
}

/** Validate card number using Luhn algorithm */
function validateCardNumber(cardNumber: string): string | null {
  const digits = cardNumber.replace(/\s/g, '')
  
  if (!digits) {
    return 'cardRequired'
  }
  
  if (!/^\d{13,19}$/.test(digits)) {
    return 'cardInvalid'
  }
  
  // Luhn algorithm
  let sum = 0
  let isEven = false
  
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i], 10)
    
    if (isEven) {
      digit *= 2
      if (digit > 9) {
        digit -= 9
      }
    }
    
    sum += digit
    isEven = !isEven
  }
  
  if (sum % 10 !== 0) {
    return 'cardInvalid'
  }
  
  return null
}

/** Validate expiry date */
function validateExpiry(expiry: string): string | null {
  if (!expiry) {
    return 'expiryRequired'
  }
  
  const match = expiry.match(/^(\d{2})\/(\d{2})$/)
  if (!match) {
    return 'expiryFormat'
  }
  
  const month = parseInt(match[1], 10)
  const year = parseInt(match[2], 10) + 2000
  
  if (month < 1 || month > 12) {
    return 'expiryMonthInvalid'
  }
  
  const now = new Date()
  const expiryDate = new Date(year, month, 0)
  
  if (expiryDate < now) {
    return 'cardExpired'
  }
  
  return null
}

/** Validate CVC */
function validateCVC(cvc: string, brand: CardBrand): string | null {
  if (!cvc) {
    return 'cvcRequired'
  }
  
  const expectedLength = brand === 'amex' ? 4 : 3
  
  if (!/^\d+$/.test(cvc)) {
    return 'cvcDigitsOnly'
  }
  
  if (cvc.length !== expectedLength && !(cvc.length === 3 && brand !== 'amex')) {
    return 'cvcLength'
  }
  
  return null
}

/** Validate cardholder name */
function validateCardholderName(name: string): string | null {
  if (!name.trim()) {
    return 'nameRequired'
  }
  
  if (name.trim().length < 2) {
    return 'nameMinLength'
  }
  
  return null
}

export function PaymentForm({ amount, onSubmit, disabled, error, success }: PaymentFormProps) {
  const t = useTranslations('checkout.payment')
  const { currency } = useHydratedCurrency()
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvc, setCvc] = useState('')
  const [cardholderName, setCardholderName] = useState('')
  const [loading, setLoading] = useState(false)
  const [touched, setTouched] = useState({
    cardNumber: false,
    expiry: false,
    cvc: false,
    cardholderName: false,
  })
  
  const cardBrand = useMemo(() => detectCardBrand(cardNumber), [cardNumber])
  const brandInfo = useMemo(() => getCardBrandInfo(cardBrand), [cardBrand])
  
  // Get CVC expected length for error message
  const cvcExpectedLength = cardBrand === 'amex' ? 4 : 3
  
  // Translate error keys
  const translateError = useCallback((errorKey: string | null): string | null => {
    if (!errorKey) return null
    if (errorKey === 'cvcLength') {
      return t('errors.cvcLength', { length: cvcExpectedLength })
    }
    return t(`errors.${errorKey}`)
  }, [t, cvcExpectedLength])
  
  // Validation errors (as keys)
  const errorKeys = useMemo(() => ({
    cardNumber: touched.cardNumber ? validateCardNumber(cardNumber) : null,
    expiry: touched.expiry ? validateExpiry(expiry) : null,
    cvc: touched.cvc ? validateCVC(cvc, cardBrand) : null,
    cardholderName: touched.cardholderName ? validateCardholderName(cardholderName) : null,
  }), [cardNumber, expiry, cvc, cardholderName, cardBrand, touched])
  
  // Translated errors
  const errors = useMemo(() => ({
    cardNumber: translateError(errorKeys.cardNumber),
    expiry: translateError(errorKeys.expiry),
    cvc: translateError(errorKeys.cvc),
    cardholderName: translateError(errorKeys.cardholderName),
  }), [errorKeys, translateError])
  
  const isFormValid = useMemo(() => {
    return (
      !validateCardNumber(cardNumber) &&
      !validateExpiry(expiry) &&
      !validateCVC(cvc, cardBrand) &&
      !validateCardholderName(cardholderName)
    )
  }, [cardNumber, expiry, cvc, cardBrand, cardholderName])
  
  const handleCardNumberChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value)
    if (formatted.replace(/\s/g, '').length <= 19) {
      setCardNumber(formatted)
    }
  }, [])
  
  const handleExpiryChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiry(e.target.value)
    setExpiry(formatted)
  }, [])
  
  const handleCvcChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '')
    if (value.length <= 4) {
      setCvc(value)
    }
  }, [])
  
  const handleBlur = useCallback((field: keyof typeof touched) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }, [])
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Mark all fields as touched
    setTouched({
      cardNumber: true,
      expiry: true,
      cvc: true,
      cardholderName: true,
    })
    
    if (!isFormValid) return
    
    setLoading(true)
    
    try {
      await onSubmit({
        cardNumber,
        expiry,
        cvc,
        cardholderName,
      })
    } finally {
      setLoading(false)
    }
  }
  
  const isDisabled = disabled || loading || success
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Error message */}
      {error && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}
      
      {/* Success message */}
      {success && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-600">
          <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
          <p className="text-sm font-medium">{t('paymentSuccess')}</p>
        </div>
      )}
      
      {/* Card number */}
      <FormField label={t('cardNumber')} id="card-number" error={errors.cardNumber}>
        <div className="relative">
          <Input
            id="card-number"
            type="text"
            inputMode="numeric"
            autoComplete="cc-number"
            placeholder={t('cardNumberPlaceholder')}
            value={cardNumber}
            onChange={handleCardNumberChange}
            onBlur={() => handleBlur('cardNumber')}
            disabled={isDisabled}
            className={cn(
              'font-mono pl-10 pr-12',
              errors.cardNumber && 'border-destructive focus-visible:ring-destructive'
            )}
          />
          <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          {brandInfo.label && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-muted-foreground">
              {brandInfo.label}
            </span>
          )}
        </div>
      </FormField>
      
      {/* Expiry and CVC row */}
      <div className="grid grid-cols-2 gap-4">
        <FormField label={t('expiryDate')} id="expiry" error={errors.expiry}>
          <Input
            id="expiry"
            type="text"
            inputMode="numeric"
            autoComplete="cc-exp"
            placeholder={t('expiryPlaceholder')}
            value={expiry}
            onChange={handleExpiryChange}
            onBlur={() => handleBlur('expiry')}
            disabled={isDisabled}
            className={cn(
              'font-mono',
              errors.expiry && 'border-destructive focus-visible:ring-destructive'
            )}
          />
        </FormField>
        
        <FormField label={t('cvc')} id="cvc" error={errors.cvc}>
          <Input
            id="cvc"
            type="text"
            inputMode="numeric"
            autoComplete="cc-csc"
            placeholder={cardBrand === 'amex' ? '1234' : '123'}
            value={cvc}
            onChange={handleCvcChange}
            onBlur={() => handleBlur('cvc')}
            disabled={isDisabled}
            maxLength={4}
            className={cn(
              'font-mono',
              errors.cvc && 'border-destructive focus-visible:ring-destructive'
            )}
          />
        </FormField>
      </div>
      
      {/* Cardholder name */}
      <FormField label={t('cardholderName')} id="cardholder-name" error={errors.cardholderName}>
        <Input
          id="cardholder-name"
          type="text"
          autoComplete="cc-name"
          placeholder={t('cardholderPlaceholder')}
          value={cardholderName}
          onChange={(e) => setCardholderName(e.target.value)}
          onBlur={() => handleBlur('cardholderName')}
          disabled={isDisabled}
          className={cn(
            errors.cardholderName && 'border-destructive focus-visible:ring-destructive'
          )}
        />
      </FormField>
      
      {/* Submit button */}
      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={isDisabled}
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {t('processing')}
          </>
        ) : success ? (
          <>
            <CheckCircle2 className="mr-2 h-4 w-4" />
            {t('paymentComplete')}
          </>
        ) : (
          <>
            <Lock className="mr-2 h-4 w-4" />
            {t('pay', { amount: formatPrice(amount, currency) })}
          </>
        )}
      </Button>
      
      {/* Security note */}
      <p className="text-xs text-center text-muted-foreground">
        {t('securityNote')}
      </p>
      
      {/* Test card hint (for development) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="text-xs text-muted-foreground bg-secondary/50 rounded-lg p-3 space-y-1">
          <p className="font-medium">{t('testCards')}</p>
          <p><code className="font-mono">4242 4242 4242 4242</code> - {t('testCardSuccess')}</p>
          <p><code className="font-mono">4000 0000 0000 0002</code> - {t('testCardDeclined')}</p>
        </div>
      )}
    </form>
  )
}
