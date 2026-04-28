<template>
  <div id="app">
    <header>
      <div class="top-bar">
        <div class="brand">
          <div class="logo-placeholder">LOGO</div>
          <span class="brand-name">BookShop</span>
        </div>

        <div class="search-row">
          <button class="category-button">Kategori</button>
          <input type="search" placeholder="Search Book Title or Creator" />
          <button class="search-button">Search</button>
        </div>

        <div class="actions">
          <button class="icon-button">♡</button>
          <router-link to="/cart" class="icon-button">🛒 <span>{{ cartStore.itemCount }}</span></router-link>
          <button class="text-button">Sign Up</button>
          <button class="text-button">Login</button>
        </div>
      </div>
    </header>

    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
</script>

<style>
#app {
  font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #1d1d27;
  min-height: 100vh;
  background: #f4f5f8;
}

header {
  background: #ffffff;
  border-bottom: 1px solid #e7e7ec;
  padding: 16px 24px;
  box-shadow: 0 1px 0 rgba(15, 23, 42, 0.04);
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-placeholder {
  width: 40px;
  height: 40px;
  background: #eef2ff;
  color: #5b6bff;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 700;
}

.brand-name {
  font-weight: 700;
  color: #111827;
}

.search-row {
  flex: 1 1 420px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.category-button,
.search-button,
.text-button,
.icon-button {
  border: none;
  background: white;
  color: #111827;
  cursor: pointer;
  border-radius: 999px;
  padding: 10px 16px;
}

.category-button {
  min-width: 110px;
  background: #f8fafc;
}

.search-button {
  background: #111827;
  color: white;
}

.search-row input {
  flex: 1;
  min-width: 0;
  padding: 10px 14px;
  border-radius: 999px;
  border: 1px solid #d6d6e2;
  outline: none;
}

.actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  font-size: 18px;
}

.icon-button span {
  margin-left: 8px;
  font-size: 14px;
}

.text-button {
  background: transparent;
  border-color: transparent;
  color: #111827;
  font-weight: 700;
}

main {
  min-height: 80vh;
  padding: 24px;
  position: relative;
}

.page-back {
  position: absolute;
  top: 24px;
  left: 24px;
  display: inline-flex;
  color: #111827;
  text-decoration: none;
  font-weight: 700;
  z-index: 10;
}
</style>
