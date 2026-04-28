<template>
  <div class="checkout">
    <h1>Checkout</h1>
    <router-link to="/" class="page-back">← Back to Home</router-link>
    <div v-if="cartStore.items.length === 0">
      <p>No items in cart.</p>
      <router-link to="/" class="back-link">Back to Home</router-link>
    </div>
    <div v-else>
      <div class="order-summary">
        <h2>Order Summary</h2>
        <div v-for="item in cartStore.items" :key="item.id" class="summary-item">
          <span>{{ item.title }} (x{{ item.quantity }})</span>
          <span>${{ (item.price * item.quantity).toFixed(2) }}</span>
        </div>
        <div class="total">
          <strong>Total: ${{ cartStore.total }}</strong>
        </div>
      </div>
      <form @submit.prevent="placeOrder" class="checkout-form">
        <h2>Shipping Information</h2>
        <div class="form-group">
          <label for="name">Name:</label>
          <input v-model="form.name" id="name" required />
        </div>
        <div class="form-group">
          <label for="email">Email:</label>
          <input v-model="form.email" type="email" id="email" required />
        </div>
        <div class="form-group">
          <label for="address">Address:</label>
          <textarea v-model="form.address" id="address" required></textarea>
        </div>
        <button type="submit" class="place-order-btn">Place Order</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
const router = useRouter()

const form = ref({
  name: '',
  email: '',
  address: ''
})

const placeOrder = () => {
  // In a real app, send to backend
  alert('Order placed successfully!')
  cartStore.items = [] // Clear cart
  router.push('/')
}
</script>

<style scoped>
.checkout {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.order-summary {
  margin-bottom: 30px;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  padding: 5px 0;
  border-bottom: 1px solid #eee;
}

.total {
  margin-top: 10px;
  font-size: 1.2em;
}

.checkout-form {
  border: 1px solid #ddd;
  padding: 20px;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
}

input, textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.place-order-btn {
  padding: 10px 20px;
  background-color: #28a745;
  color: white;
  border: none;
  cursor: pointer;
  width: 100%;
}

.place-order-btn:hover {
  background-color: #218838;
}

.back-link,
.page-back {
  display: inline-block;
  margin-top: 20px;
  color: #007bff;
  text-decoration: none;
}
</style>