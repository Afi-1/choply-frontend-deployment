// OWNER: Wendy — TEMPORARY test data until Marcia's "+ Add" button exists.
// Delete this file once real menus work.
import { addItem, setQuantity } from './cartStore'

export function loadSampleCart() {
  const restaurant = { id: '6750f3a2b1c4d5e6f7890123', name: "Auntie Esi's Waakye", deliveryFee: 8 }
  addItem(restaurant, { menuItemId: 'a1', name: 'Waakye with egg & wele', price: 20 })
  addItem(restaurant, { menuItemId: 'a2', name: 'Kelewele (side)', price: 10 })
  addItem(restaurant, { menuItemId: 'a3', name: 'Sobolo', price: 8 })
  setQuantity('a1', 2)
  setQuantity('a3', 2)
}