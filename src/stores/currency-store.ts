import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export type Currency = 'RON' | 'USD'

type CurrencyState = {
  currency: Currency
  hydrated: boolean
  setCurrency: (currency: Currency) => void
  setHydrated: (hydrated: boolean) => void
}

export const useCurrencyStore = create<CurrencyState>()(
  persist(
    (set) => ({
      currency: 'RON',
      hydrated: false,

      setHydrated: (hydrated) => {
        set({ hydrated })
      },

      setCurrency: (currency) => {
        set({ currency })
      },
    }),
    {
      name: 'bekys-currency',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ currency: state.currency }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true)
      },
    }
  )
)

/**
 * Hook that returns currency store values only after hydration.
 * Use this for values that should show default during SSR to avoid hydration mismatches.
 */
export function useHydratedCurrency() {
  const hydrated = useCurrencyStore((state) => state.hydrated)
  const currency = useCurrencyStore((state) => state.currency)
  const setCurrency = useCurrencyStore((state) => state.setCurrency)

  return {
    hydrated,
    currency: hydrated ? currency : 'RON',
    setCurrency,
  }
}
