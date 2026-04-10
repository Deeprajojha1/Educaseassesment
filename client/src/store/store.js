import { configureStore } from '@reduxjs/toolkit'
import authReducer, { storageKey } from './authSlice.js'

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
})

store.subscribe(() => {
  const { auth } = store.getState()
  const nextState = JSON.stringify(auth)
  localStorage.setItem(storageKey, nextState)
})