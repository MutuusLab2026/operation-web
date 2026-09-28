import type { DemoAdapter } from './types'

const STORAGE_PREFIX = 'operation-web:'

export const mockDemoAdapter: DemoAdapter = {
  async reset() {
    Object.keys(localStorage)
      .filter((key) => key.startsWith(STORAGE_PREFIX))
      .forEach((key) => localStorage.removeItem(key))
  },
}
