import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { DeliveryType, TimeSlot, DeliveryAddress } from '@/types/delivery'
import { getDeliveryPrice } from '@/server/data/delivery'

/** Empty address state */
const emptyAddress: DeliveryAddress = {
  recipientName: '',
  street: '',
  apt: '',
  city: '',
  state: '',
  zip: '',
  phone: '',
  instructions: '',
}

type DeliveryState = {
  // Selection state
  deliveryType: DeliveryType | null
  deliveryDate: string | null  // ISO format: YYYY-MM-DD
  timeSlot: TimeSlot | null
  address: DeliveryAddress
  
  // Hydration state for SSR
  hydrated: boolean
  
  // Actions
  setDeliveryType: (type: DeliveryType | null) => void
  setDeliveryDate: (date: string | null) => void
  setTimeSlot: (slot: TimeSlot | null) => void
  setAddress: (address: Partial<DeliveryAddress>) => void
  resetAddress: () => void
  clearDelivery: () => void
  setHydrated: (hydrated: boolean) => void
  
  // Computed
  getDeliveryFee: (subtotal: number) => number
  isComplete: () => boolean
}

export const useDeliveryStore = create<DeliveryState>()(
  persist(
    (set, get) => ({
      deliveryType: null,
      deliveryDate: null,
      timeSlot: null,
      address: { ...emptyAddress },
      hydrated: false,

      setHydrated: (hydrated) => {
        set({ hydrated })
      },

      setDeliveryType: (type) => {
        set({ 
          deliveryType: type,
          // Reset date and time slot when changing delivery type
          deliveryDate: null,
          timeSlot: null,
        })
      },

      setDeliveryDate: (date) => {
        set({ deliveryDate: date })
      },

      setTimeSlot: (slot) => {
        set({ timeSlot: slot })
      },

      setAddress: (partial) => {
        const { address } = get()
        set({ address: { ...address, ...partial } })
      },

      resetAddress: () => {
        set({ address: { ...emptyAddress } })
      },

      clearDelivery: () => {
        set({
          deliveryType: null,
          deliveryDate: null,
          timeSlot: null,
          address: { ...emptyAddress },
        })
      },

      getDeliveryFee: (subtotal) => {
        const { deliveryType } = get()
        if (!deliveryType) return 0
        return getDeliveryPrice(deliveryType, subtotal)
      },

      isComplete: () => {
        const { deliveryType, deliveryDate, timeSlot, address } = get()
        
        // All selections must be made
        if (!deliveryType || !deliveryDate || !timeSlot) return false
        
        // Required address fields must be filled
        const requiredFields: (keyof DeliveryAddress)[] = [
          'recipientName',
          'street',
          'city',
          'state',
          'zip',
          'phone',
        ]
        
        return requiredFields.every((field) => address[field].trim() !== '')
      },
    }),
    {
      name: 'bekys-delivery',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        deliveryType: state.deliveryType,
        deliveryDate: state.deliveryDate,
        timeSlot: state.timeSlot,
        address: state.address,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true)
      },
    }
  )
)

/**
 * Hook that returns delivery store values only after hydration.
 * Use this for values that should be empty during SSR to avoid hydration mismatches.
 */
export function useHydratedDelivery() {
  const hydrated = useDeliveryStore((state) => state.hydrated)
  const deliveryType = useDeliveryStore((state) => state.deliveryType)
  const deliveryDate = useDeliveryStore((state) => state.deliveryDate)
  const timeSlot = useDeliveryStore((state) => state.timeSlot)
  const address = useDeliveryStore((state) => state.address)
  const isComplete = useDeliveryStore((state) => state.isComplete())
  const getDeliveryFee = useDeliveryStore((state) => state.getDeliveryFee)

  return {
    hydrated,
    deliveryType: hydrated ? deliveryType : null,
    deliveryDate: hydrated ? deliveryDate : null,
    timeSlot: hydrated ? timeSlot : null,
    address: hydrated ? address : emptyAddress,
    isComplete: hydrated ? isComplete : false,
    getDeliveryFee: hydrated ? getDeliveryFee : () => 0,
  }
}
