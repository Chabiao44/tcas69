'use client'
import { create } from 'zustand'

export interface Student {
  id: string
  firstName: string
  lastName: string
  address: string
  phone: string
  school: string
  gpa: number
  talent: string
  reason: string
  major: string
  university: string
  image?: string
}

interface PortfolioState {
  students: Student[]
  addStudent: (s: Student) => void
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  students: [],
  addStudent: (s) => set((state) => ({ students: [...state.students, s] })),
}))
