import { create } from 'zustand'

const stored = localStorage.getItem('auth')
const initial = stored ? JSON.parse(stored) : { token: null, user: null }

export const useAuthStore = create((set, get) => ({
	token: initial.token,
	user: initial.user,
	login: ({ token, user }) => {
		localStorage.setItem('auth', JSON.stringify({ token, user }))
		set({ token, user })
	},
	logout: () => {
		localStorage.removeItem('auth')
		set({ token: null, user: null })
	},
}))
