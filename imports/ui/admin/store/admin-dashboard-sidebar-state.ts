import { writable } from 'svelte/store'

function createAdminSidebarState() {
  const { subscribe, set, update } = writable(true)

  return {
    subscribe,
    toggle: () => update((isOpen) => !isOpen),
    open: () => set(true),
    close: () => set(false),
  }
}

export const adminSidebarState = createAdminSidebarState()
