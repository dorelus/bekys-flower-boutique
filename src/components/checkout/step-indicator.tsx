'use client'

import Link from 'next/link'
import { Check, ShoppingCart, Truck, CreditCard } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { CheckoutStep } from '@/stores/checkout-store'

type Step = {
  id: CheckoutStep | 'cart'
  label: string
  icon: React.ElementType
  href?: string
}

const steps: Step[] = [
  { id: 'cart', label: 'Cart', icon: ShoppingCart, href: '/cart' },
  { id: 'delivery', label: 'Delivery', icon: Truck },
  { id: 'review', label: 'Review', icon: Check },
  { id: 'payment', label: 'Payment', icon: CreditCard },
]

type StepIndicatorProps = {
  currentStep: CheckoutStep
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  const currentIndex = steps.findIndex((s) => s.id === currentStep)

  return (
    <nav className="mb-8">
      <ol className="flex items-center justify-center gap-2 sm:gap-4">
        {steps.map((step, index) => {
          const isCompleted = index < currentIndex || (step.id === 'cart')
          const isCurrent = step.id === currentStep
          const isPast = index < currentIndex

          const StepContent = (
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  'flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors',
                  isCompleted
                    ? 'bg-primary border-primary text-primary-foreground'
                    : isCurrent
                      ? 'border-primary text-primary'
                      : 'border-muted-foreground/30 text-muted-foreground/50'
                )}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <step.icon className="h-4 w-4" />
                )}
              </div>
              <span
                className={cn(
                  'hidden sm:block text-sm font-medium',
                  isCurrent
                    ? 'text-foreground'
                    : isPast
                      ? 'text-primary'
                      : 'text-muted-foreground/50'
                )}
              >
                {step.label}
              </span>
            </div>
          )

          return (
            <li key={step.id} className="flex items-center">
              {step.href && isPast ? (
                <Link
                  href={step.href}
                  className="hover:opacity-80 transition-opacity"
                >
                  {StepContent}
                </Link>
              ) : (
                StepContent
              )}

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    'w-8 sm:w-12 h-0.5 mx-2',
                    index < currentIndex
                      ? 'bg-primary'
                      : 'bg-muted-foreground/20'
                  )}
                />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
