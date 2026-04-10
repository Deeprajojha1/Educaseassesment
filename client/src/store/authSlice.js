import { createSlice } from '@reduxjs/toolkit'

const storageKey = 'popx-auth'

function readStoredAuth() {
  try {
    const stored = localStorage.getItem(storageKey)

    if (!stored) {
      return { isAuthenticated: false, user: null }
    }

    const parsed = JSON.parse(stored)

    return {
      isAuthenticated: Boolean(parsed?.isAuthenticated),
      user: parsed?.user ?? null,
    }
  } catch {
    return { isAuthenticated: false, user: null }
  }
}

const initialState = readStoredAuth()

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action) {
      state.isAuthenticated = true
      state.user = action.payload
    },
    logout(state) {
      state.isAuthenticated = false
    },
  },
})

export const { setCredentials, logout } = authSlice.actions
export { storageKey }
export default authSlice.reducer