import assert from 'node:assert/strict'
import {store, add, remove, total} from './store.js'
store.dispatch(add({id:1, preco:12.45}))
store.dispatch(add({id:1, preco:12.45}))
store.dispatch(add({id:2, preco:4.90}))
assert.equal(total(store.getState().cart), 29.80)
store.dispatch(remove(1))
assert.equal(total(store.getState().cart), 4.90)
