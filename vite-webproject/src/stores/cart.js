import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])

  const addToCart = (book) => {
    const existing = items.value.find(item => item.id === book.id)
    if (existing) {
      existing.quantity += 1
    } else {
      items.value.push({ ...book, quantity: 1 })
    }
  }

  const removeFromCart = (id) => {
    items.value = items.value.filter(item => item.id !== id)
  }

  const updateQuantity = (id, quantity) => {
    const item = items.value.find(item => item.id === id)
    if (item) {
      item.quantity = quantity
      if (item.quantity <= 0) {
        removeFromCart(id)
      }
    }
  }

  const total = computed(() => {
    return items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  })

  const itemCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  return {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    total,
    itemCount
  }
})