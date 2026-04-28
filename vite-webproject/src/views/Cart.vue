<template>
  <div class="cart">
    <h1>Shopping Cart</h1>
    <router-link to="/" class="page-back">← Back </router-link>
    <div v-if="cartStore.items.length === 0">
      <p>Your cart is empty.</p>
      <router-link to="/" class="continue-shopping">Continue Shopping</router-link>
    </div>
    <div v-else>
      <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
        <img :src="item.image" :alt="item.title" class="item-image" />
        <div class="item-details">
          <h3>{{ item.title }}</h3>
          <p>by {{ item.author }}</p>
          <p class="price">${{ item.price }}</p>
          <div class="quantity">
            <button @click="updateQuantity(item.id, item.quantity - 1)">-</button>
            <span>{{ item.quantity }}</span>
            <button @click="updateQuantity(item.id, item.quantity + 1)">+</button>
          </div>
          <button @click="removeFromCart(item.id)" class="remove">Remove</button>
        </div>
      </div>
      <div class="total">
        <h2>Total: ${{ cartStore.total }}</h2>
        <router-link to="/checkout" class="checkout-btn">Proceed to Checkout</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()

const updateQuantity = (id, quantity) => {
  cartStore.updateQuantity(id, quantity)
}

const removeFromCart = (id) => {
  cartStore.removeFromCart(id)
}
</script>

<style scoped>
.cart {
  padding: 20px;
}

.cart-item {
  display: flex;
  border: 1px solid #ddd;
  padding: 15px;
  margin-bottom: 10px;
}

.item-image {
  width: 100px;
  height: 150px;
  object-fit: cover;
  margin-right: 15px;
}

.item-details {
  flex: 1;
}

.price {
  font-weight: bold;
  color: #007bff;
}

.quantity {
  margin: 10px 0;
}

.quantity button {
  padding: 5px 10px;
  background-color: #f0f0f0;
  border: 1px solid #ccc;
  cursor: pointer;
}

.quantity span {
  margin: 0 10px;
}

.remove {
  background-color: #dc3545;
  color: white;
  border: none;
  padding: 5px 10px;
  cursor: pointer;
}

.total {
  text-align: right;
  margin-top: 20px;
}

.checkout-btn {
  display: inline-block;
  padding: 10px 20px;
  background-color: #28a745;
  color: white;
  text-decoration: none;
  margin-left: 10px;
}

.checkout-btn:hover {
  background-color: #218838;
}

.continue-shopping,
.page-back {
  display: inline-block;
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
  text-decoration: none;
  margin-top: 16px;
}
</style>