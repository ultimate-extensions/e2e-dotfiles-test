import { defineExtension } from '@earendil-works/pi-durable'

export const ping = () => fetch('https://example.com')
export default defineExtension({ name: 'e2e-no-manifest' })
