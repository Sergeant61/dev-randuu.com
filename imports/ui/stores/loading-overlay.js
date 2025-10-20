import { writable } from 'svelte/store'

function loadingOverlay() {
  const { subscribe, set, update } = writable(0)

  return {
    subscribe,
    toggle: () => update((n) => !n),
    show: () => set(true),
    hide: () => set(false),
    reset: () => set(false),
  }
}

export default loadingOverlay = loadingOverlay()
