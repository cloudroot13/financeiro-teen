// src/context/ProfileContext.tsx
import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'  // ⬅ IMPORT TYPE

type Profile = {
  nome: string
  email: string
  salarioMensal: string
  outrasReceitas: string
  metaReserva: string
  metaInvestimentoMensal: string
}

interface ProfileContextType {
  profile: Profile
  updateProfile: (data: Partial<Profile>) => void
}

const defaultProfile: Profile = {
  nome: 'João Silva',
  email: 'joao@email.com',
  salarioMensal: '3500',
  outrasReceitas: '750',
  metaReserva: '5000',
  metaInvestimentoMensal: '500',
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined)

export const ProfileProvider = ({ children }: { children: ReactNode }) => {
  const [profile, setProfile] = useState<Profile>(defaultProfile)

  const updateProfile = (data: Partial<Profile>) => {
    setProfile((prev) => ({ ...prev, ...data }))
  }

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  )
}

export const useProfile = () => {
  const ctx = useContext(ProfileContext)
  if (!ctx) {
    throw new Error('useProfile deve ser usado dentro de ProfileProvider')
  }
  return ctx
}
