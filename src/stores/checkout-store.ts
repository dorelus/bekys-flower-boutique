import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

/** Checkout step identifiers */
export type CheckoutStep = 'delivery' | 'review' | 'payment'

/** Payment processing status */
export type PaymentStatus = 'idle' | 'processing' | 'succeeded' | 'failed'

type CheckoutState = {
  // Current step
  currentStep: CheckoutStep
  
  // Guest contact info
  guestEmail: string
  
  // Payment state
  paymentStatus: PaymentStatus
  paymentError: string | null
  paymentIntentId: string | null
  
  // Order completion state
  orderPlaced: boolean
  orderId: string | null
  orderNumber: string | null
  
  // Hydration state for SSR
  hydrated: boolean
  
  // Actions
  setStep: (step: CheckoutStep) => void
  setGuestEmail: (email: string) => void
  setPaymentStatus: (status: PaymentStatus) => void
  setPaymentError: (error: string | null) => void
  setPaymentIntentId: (id: string | null) => void
  placeOrder: (orderId: string, orderNumber: string) => void
  resetCheckout: () => void
  setHydrated: (hydrated: boolean) => void
}

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set) => ({
      currentStep: 'delivery',
      guestEmail: '',
      paymentStatus: 'idle',
      paymentError: null,
      paymentIntentId: null,
      orderPlaced: false,
      orderId: null,
      orderNumber: null,
      hydrated: false,

      setHydrated: (hydrated) => {
        set({ hydrated })
      },

      setStep: (step) => {
        set({ currentStep: step })
      },

      setGuestEmail: (email) => {
        set({ guestEmail: email })
      },

      setPaymentStatus: (status) => {
        set({ paymentStatus: status })
      },

      setPaymentError: (error) => {
        set({ paymentError: error })
      },

      setPaymentIntentId: (id) => {
        set({ paymentIntentId: id })
      },

      placeOrder: (orderId: string, orderNumber: string) => {
        set({
          orderPlaced: true,
          orderId,
          orderNumber,
        })
      },

      resetCheckout: () => {
        set({
          currentStep: 'delivery',
          guestEmail: '',
          paymentStatus: 'idle',
          paymentError: null,
          paymentIntentId: null,
          orderPlaced: false,
          orderId: null,
          orderNumber: null,
        })
      },
    }),
    {
      name: 'bekys-checkout',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        currentStep: state.currentStep,
        guestEmail: state.guestEmail,
        orderPlaced: state.orderPlaced,
        orderId: state.orderId,
        orderNumber: state.orderNumber,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true)
      },
    }
  )
)

/**
 * Hook that returns checkout store values only after hydration.
 */
export function useHydratedCheckout() {
  const hydrated = useCheckoutStore((state) => state.hydrated)
  const currentStep = useCheckoutStore((state) => state.currentStep)
  const guestEmail = useCheckoutStore((state) => state.guestEmail)
  const paymentStatus = useCheckoutStore((state) => state.paymentStatus)
  const paymentError = useCheckoutStore((state) => state.paymentError)
  const paymentIntentId = useCheckoutStore((state) => state.paymentIntentId)
  const orderPlaced = useCheckoutStore((state) => state.orderPlaced)
  const orderId = useCheckoutStore((state) => state.orderId)
  const orderNumber = useCheckoutStore((state) => state.orderNumber)

  return {
    hydrated,
    currentStep: hydrated ? currentStep : 'delivery',
    guestEmail: hydrated ? guestEmail : '',
    paymentStatus: hydrated ? paymentStatus : 'idle',
    paymentError: hydrated ? paymentError : null,
    paymentIntentId: hydrated ? paymentIntentId : null,
    orderPlaced: hydrated ? orderPlaced : false,
    orderId: hydrated ? orderId : null,
    orderNumber: hydrated ? orderNumber : null,
  }
}
