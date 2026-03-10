'use client'

import { useCallback } from 'react'
import { useTranslations } from 'next-intl'
import { useLocale } from 'next-intl'
import type { DeliveryAddress } from '@/types/delivery'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

type AddressFormProps = {
  address: DeliveryAddress
  onChange: (address: Partial<DeliveryAddress>) => void
  errors?: Partial<Record<keyof DeliveryAddress, string>>
}

// US States for dropdown
const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY', 'DC'
]

// Romanian Counties (Județe)
const ROMANIAN_COUNTIES = [
  'Alba', 'Arad', 'Argeș', 'Bacău', 'Bihor', 'Bistrița-Năsăud', 'Botoșani',
  'Brașov', 'Brăila', 'București', 'Buzău', 'Caraș-Severin', 'Călărași',
  'Cluj', 'Constanța', 'Covasna', 'Dâmbovița', 'Dolj', 'Galați', 'Giurgiu',
  'Gorj', 'Harghita', 'Hunedoara', 'Ialomița', 'Iași', 'Ilfov', 'Maramureș',
  'Mehedinți', 'Mureș', 'Neamț', 'Olt', 'Prahova', 'Satu Mare', 'Sălaj',
  'Sibiu', 'Suceava', 'Teleorman', 'Timiș', 'Tulcea', 'Vaslui', 'Vâlcea',
  'Vrancea'
]

type FormFieldProps = {
  label: string
  id: string
  required?: boolean
  error?: string
  children: React.ReactNode
}

function FormField({ label, id, required, error, children }: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs text-destructive">{error}</p>
      )}
    </div>
  )
}

export function AddressForm({ address, onChange, errors = {} }: AddressFormProps) {
  const t = useTranslations('checkout')
  const locale = useLocale()
  const isRomanian = locale === 'ro'

  // Translate error keys to actual error messages
  const translatedErrors = Object.fromEntries(
    Object.entries(errors).map(([key, val]) => [key, val ? t(val) : undefined])
  ) as Partial<Record<keyof DeliveryAddress, string>>

  const handleChange = useCallback(
    (field: keyof DeliveryAddress) => (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
      onChange({ [field]: e.target.value })
    },
    [onChange]
  )

  const stateOptions = isRomanian ? ROMANIAN_COUNTIES : US_STATES

  return (
    <div className="space-y-4">
      {/* Recipient Name */}
      <FormField label={t('address.recipientName')} id="recipientName" required error={translatedErrors.recipientName}>
        <Input
          id="recipientName"
          placeholder={t('address.recipientNamePlaceholder')}
          value={address.recipientName}
          onChange={handleChange('recipientName')}
          className={cn(translatedErrors.recipientName && 'border-destructive')}
        />
      </FormField>

      {/* Street Address */}
      <FormField label={t('address.street')} id="street" required error={translatedErrors.street}>
        <Input
          id="street"
          placeholder={t('address.streetPlaceholder')}
          value={address.street}
          onChange={handleChange('street')}
          className={cn(translatedErrors.street && 'border-destructive')}
        />
      </FormField>

      {/* Apt/Suite */}
      <FormField label={t('address.apt')} id="apt">
        <Input
          id="apt"
          placeholder={t('address.aptPlaceholder')}
          value={address.apt}
          onChange={handleChange('apt')}
        />
      </FormField>

      {/* City, State, Zip - grid on larger screens */}
      <div className="grid grid-cols-2 sm:grid-cols-6 gap-4">
        {/* City - takes more space */}
        <div className="col-span-2 sm:col-span-3">
          <FormField label={t('address.city')} id="city" required error={translatedErrors.city}>
            <Input
              id="city"
              placeholder={t('address.cityPlaceholder')}
              value={address.city}
              onChange={handleChange('city')}
              className={cn(translatedErrors.city && 'border-destructive')}
            />
          </FormField>
        </div>

        {/* State/County */}
        <div className={cn(isRomanian ? 'col-span-1 sm:col-span-2' : 'col-span-1 sm:col-span-1')}>
          <FormField 
            label={isRomanian ? t('address.county') : t('address.state')} 
            id="state" 
            required 
            error={translatedErrors.state}
          >
            <select
              id="state"
              value={address.state}
              onChange={handleChange('state')}
              className={cn(
                'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
                translatedErrors.state && 'border-destructive'
              )}
            >
              <option value="">--</option>
              {stateOptions.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        {/* Zip/Postal Code */}
        <div className={cn(isRomanian ? 'col-span-1 sm:col-span-1' : 'col-span-1 sm:col-span-2')}>
          <FormField 
            label={isRomanian ? t('address.postalCode') : t('address.zip')} 
            id="zip" 
            required 
            error={translatedErrors.zip}
          >
            <Input
              id="zip"
              placeholder={isRomanian ? t('address.postalCodePlaceholder') : t('address.zipPlaceholder')}
              value={address.zip}
              onChange={handleChange('zip')}
              maxLength={isRomanian ? 6 : 5}
              className={cn(translatedErrors.zip && 'border-destructive')}
            />
          </FormField>
        </div>
      </div>

      {/* Phone */}
      <FormField label={t('address.phone')} id="phone" required error={translatedErrors.phone}>
        <Input
          id="phone"
          type="tel"
          placeholder={isRomanian ? t('address.phonePlaceholderRO') : t('address.phonePlaceholder')}
          value={address.phone}
          onChange={handleChange('phone')}
          className={cn(translatedErrors.phone && 'border-destructive')}
        />
      </FormField>

      {/* Delivery Instructions */}
      <FormField label={t('address.instructions')} id="instructions">
        <textarea
          id="instructions"
          rows={3}
          placeholder={t('address.instructionsPlaceholder')}
          value={address.instructions}
          onChange={handleChange('instructions')}
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
        />
      </FormField>
    </div>
  )
}

/** Validate address form and return error keys for translation */
export function validateAddress(address: DeliveryAddress, locale: string = 'en'): Partial<Record<keyof DeliveryAddress, string>> {
  const errors: Partial<Record<keyof DeliveryAddress, string>> = {}
  const isRomanian = locale === 'ro'

  // Required fields
  if (!address.recipientName.trim()) {
    errors.recipientName = 'address.errors.recipientNameRequired'
  }
  if (!address.street.trim()) {
    errors.street = 'address.errors.streetRequired'
  }
  if (!address.city.trim()) {
    errors.city = 'address.errors.cityRequired'
  }
  if (!address.state) {
    errors.state = isRomanian ? 'address.errors.countyRequired' : 'address.errors.stateRequired'
  }

  // Zip/Postal code validation
  if (!address.zip.trim()) {
    errors.zip = isRomanian ? 'address.errors.postalCodeRequired' : 'address.errors.zipRequired'
  } else if (isRomanian) {
    // Romanian postal codes are 6 digits
    if (!/^\d{6}$/.test(address.zip)) {
      errors.zip = 'address.errors.postalCodeInvalid'
    }
  } else {
    // US ZIP codes are 5 digits
    if (!/^\d{5}$/.test(address.zip)) {
      errors.zip = 'address.errors.zipInvalid'
    }
  }

  // Phone validation - basic format check
  if (!address.phone.trim()) {
    errors.phone = 'address.errors.phoneRequired'
  } else {
    // Remove non-digits and check length (at least 10 digits for both locales)
    const digitsOnly = address.phone.replace(/\D/g, '')
    if (digitsOnly.length < 10) {
      errors.phone = 'address.errors.phoneInvalid'
    }
  }

  return errors
}
