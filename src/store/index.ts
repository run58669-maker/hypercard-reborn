// Public surface of the store module (design.md §2).
export { createCardStore, openCardStore } from './cardStore'
export type { CardStoreOptions, OpenCardStoreOptions } from './cardStore'
export { CARDS_KEY, browserStorage } from './persistence'
export type { StorageLike } from './persistence'
export { seedCards } from './seed'
export type { Card, CardObject, CardStore, CommitResult, ScriptOrigin, StoreChange, WriteResult } from './types'
