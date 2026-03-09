'use client'

import { useCallback } from 'react'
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
  const handleChange = useCallback(
    (field: keyof DeliveryAddress) => (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
      onChange({ [field]: e.target.value })
    },
    [onChange]
  )

  return (
    <div className="space-y-4">
      {/* Recipient Name */}
      <FormField label="Recipient Name" id="recipientName" required error={errors.recipientName}>
        <Input
          id="recipientName"
          placeholder="Full name"
          value={address.recipientName}
          onChange={handleChange('recipientName')}
          className={cn(errors.recipientName && 'border-destructive')}
        />
      </FormField>

      {/* Street Address */}
      <FormField label="Street Address" id="street" required error={errors.street}>
        <Input
          id="street"
          placeholder="123 Main Street"
          value={address.street}
          onChange={handleChange('street')}
          className={cn(errors.street && 'border-destructive')}
        />
      </FormField>

      {/* Apt/Suite */}
      <FormField label="Apt / Suite / Unit" id="apt">
        <Input
          id="apt"
          placeholder="Optional"
          value={address.apt}
          onChange={handleChange('apt')}
        />
      </FormField>

      {/* City, State, Zip - grid on larger screens */}
      <div className="grid grid-cols-2 sm:grid-cols-6 gap-4">
        {/* City - takes more space */}
        <div className="col-span-2 sm:col-span-3">
          <FormField label="City" id="city" required error={errors.city}>
            <Input
              id="city"
              placeholder="City"
              value={address.city}
              onChange={handleChange('city')}
              className={cn(errors.city && 'border-destructive')}
            />
          </FormField>
        </div>

        {/* State */}
        <div className="col-span-1 sm:col-span-1">
          <FormField label="State" id="state" required error={errors.state}>
            <select
              id="state"
              value={address.state}
              onChange={handleChange('state')}
              className={cn(
                'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
                errors.state && 'border-destructive'
              )}
            >
              <option value="">--</option>
              {US_STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        {/* Zip */}
        <div className="col-span-1 sm:col-span-2">
          <FormField label="ZIP Code" id="zip" required error={errors.zip}>
            <Input
              id="zip"
              placeholder="12345"
              value={address.zip}
              onChange={handleChange('zip')}
              maxLength={5}
              className={cn(errors.zip && 'border-destructive')}
            />
          </FormField>
        </div>
      </div>

      {/* Phone */}
      <FormField label="Phone Number" id="phone" required error={errors.phone}>
        <Input
          id="phone"
          type="tel"
          placeholder="(555) 123-4567"
          value={address.phone}
          onChange={handleChange('phone')}
          className={cn(errors.phone && 'border-destructive')}
        />
      </FormField>

      {/* Delivery Instructions */}
      <FormField label="Delivery Instructions" id="instructions">
        <textarea
          id="instructions"
          rows={3}
          placeholder="Gate code, building access, special requests..."
          value={address.instructions}
          onChange={handleChange('instructions')}
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
        />
      </FormField>
    </div>
  )
}

/** Validate address form and return errors */
export function validateAddress(address: DeliveryAddress): Partial<Record<keyof DeliveryAddress, string>> {
  const errors: Partial<Record<keyof DeliveryAddress, string>> = {}

  // Required fields
  if (!address.recipientName.trim()) {
    errors.recipientName = 'Recipient name is required'
  }
  if (!address.street.trim()) {
    errors.street = 'Street address is required'
  }
  if (!address.city.trim()) {
    errors.city = 'City is required'
  }
  if (!address.state) {
    errors.state = 'State is required'
  }

  // Zip validation - 5 digits
  if (!address.zip.trim()) {
    errors.zip = 'ZIP code is required'
  } else if (!/^\d{5}$/.test(address.zip)) {
    errors.zip = 'Enter a valid 5-digit ZIP'
  }

  // Phone validation - basic format check
  if (!address.phone.trim()) {
    errors.phone = 'Phone number is required'
  } else {
    // Remove non-digits and check length
    const digitsOnly = address.phone.replace(/\D/g, '')
    if (digitsOnly.length < 10) {
      errors.phone = 'Enter a valid phone number'
    }
  }

  return errors
}
