import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  address?: string
  isConnected: boolean
  balance: number
  stakedBalance: number
  xp: number
  level: number
  streak: number
  vipTier: 'bronze' | 'silver' | 'gold' | 'platinum'
}

interface Activity {
  id: string
  type: string
  description: string
  timestamp: Date
}

interface AppState {
  user: User
  network: 'ETH' | 'BSC' | 'MATIC'
  rloPrice: number
  activities: Activity[]
  connectWallet: (a: string) => void
  disconnectWallet: () => void
  setNetwork: (n: 'ETH' | 'BSC' | 'MATIC') => void
  updateBalance: (n: number) => void
  addXP: (n: number) => void
  claimDailyReward: () => void
  addActivity: (a: { type: string; description: string }) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: {
        isConnected: false,
        balance: 12450,
        stakedBalance: 8200,
        xp: 4750,
        level: 12,
        streak: 7,
        vipTier: 'gold',
      },
      network: 'ETH',
      rloPrice: 0.0847,
      activities: [],
      connectWallet: (address) =>
        set((s) => ({ user: { ...s.user, address, isConnected: true } })),
      disconnectWallet: () =>
        set((s) => ({ user: { ...s.user, address: undefined, isConnected: false } })),
      setNetwork: (network) => set({ network }),
      updateBalance: (amount) =>
        set((s) => ({ user: { ...s.user, balance: s.user.balance + amount } })),
      addXP: (amount) =>
        set((s) => {
          const xp = s.user.xp + amount
          return { user: { ...s.user, xp, level: Math.floor(xp / 500) + 1 } }
        }),
      claimDailyReward: () =>
        set((s) => ({
          user: {
            ...s.user,
            streak: s.user.streak + 1,
            balance: s.user.balance + 50,
            xp: s.user.xp + 200,
          },
        })),
      addActivity: (activity) =>
        set((s) => ({
          activities: [
            {
              ...activity,
              id: Math.random().toString(36).substr(2, 9),
              timestamp: new Date(),
            },
            ...s.activities.slice(0, 19),
          ],
        })),
    }),
    {
      name: 'rialo-storage',
      partialize: (s) => ({ user: s.user, network: s.network }),
    }
  )
)
