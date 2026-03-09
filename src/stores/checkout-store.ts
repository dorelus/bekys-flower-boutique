import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

/** Checkout step identifiers */
export type CheckoutStep = 'delivery' | 'review'

type CheckoutState = {
  // Current step
  currentStep: CheckoutStep
  
  // Guest contact info
  guestEmail: string
  
  // Order completion state
  orderPlaced: boolean
  orderId: string | null
  orderNumber: string | null
  
  // Hydration state for SSR
  hydrated: boolean
  
  // Actions
  setStep: (step: CheckoutStep) => void
  setGuestEmail: (email: string) => void
  placeOrder: () => { orderId: string; orderNumber: string }
  resetCheckout: () => void
  setHydrated: (hydrated: boolean) => void
}

/** Generate a random order ID */
function generateOrderId(): string {
  return `ord_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`
}

/** Generate a human-readable order number */
function generateOrderNumber(): string {
  const year = new Date().getFullYear()
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  return `BFB-${year}-${random}`
}

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set) => ({
      currentStep: 'delivery',
      guestEmail: '',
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

      placeOrder: () => {
        const orderId = generateOrderId()
        const orderNumber = generateOrderNumber()
        set({
          orderPlaced: true,
          orderId,
          orderNumber,
        })
        return { orderId, orderNumber }
      },

      resetCheckout: () => {
        set({
          currentStep: 'delivery',
          guestEmail: '',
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
  const orderPlaced = useCheckoutStore((state) => state.orderPlaced)
  const orderId = useCheckoutStore((state) => state.orderId)
  const orderNumber = useCheckoutStore((state) => state.orderNumber)

  return {
    hydrated,
    currentStep: hydrated ? currentStep : 'delivery',
    guestEmail: hydrated ? guestEmail : '',
    orderPlaced: hydrated ? orderPlaced : false,
    orderId: hydrated ? orderId : null,
    orderNumber: hydrated ? orderNumber : null,
  }
}
