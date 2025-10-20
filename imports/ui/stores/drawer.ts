import { writable, type Writable } from 'svelte/store'

const DrawerUtil: Writable<DrawerComponent> = writable({ component: null, props: undefined, options: undefined, onClose: undefined })

export default DrawerUtil
