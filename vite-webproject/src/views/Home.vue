<template>
  <div class="home">
    <section class="hero-section">
      <div class="hero-main-card">
        <div class="hero-image-placeholder">Placeholder Image</div>
      </div>
      <div class="hero-side-cards">
        <div class="side-card">
          
        </div>
        <div class="side-card">
        
        </div>
      </div>
    </section>

    <section class="book-grid-section">
      <div class="section-header">
        <h2>Explore Books</h2>
        <p>Browse the latest titles and add your favorites to cart.</p>
      </div>

      <div class="book-list">
        <div v-for="book in books" :key="book.id" class="book-card">
          <div class="book-image-placeholder">Image Placeholder</div>
          <div class="book-details">
            <h3>{{ book.title }}</h3>
            <p class="author">by {{ book.author }}</p>
            <p class="price">${{ book.price.toFixed(2) }}</p>
          </div>
          <div class="card-actions">
            <button @click="addToCart(book)" class="add-to-cart">Add to Cart</button>
            <router-link :to="`/book/${book.id}`" class="view-details">View Details</router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()

const books = ref([
  {
    id: 1,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    price: 10.99,
    description: 'A classic novel about the American Dream.'
  },
  {
    id: 2,
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    price: 12.99,
    description: 'A story of racial injustice and childhood innocence.'
  },
  {
    id: 3,
    title: '1984',
    author: 'George Orwell',
    price: 9.99,
    description: 'A dystopian novel about totalitarianism.'
  },
  {
    id: 4,
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    price: 11.99,
    description: 'A romantic novel of manners.'
  }
])

const addToCart = (book) => {
  cartStore.addToCart(book)
  alert(`${book.title} added to cart!`)
}
</script>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.hero-section {
  display: grid;
  grid-template-columns: 1.7fr 1fr;
  gap: 24px;
  align-items: stretch;
}

.hero-main-card,
.side-card {
  background: white;
  border: 1px solid #e7e7ec;
  border-radius: 24px;
  padding: 24px;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
}

.hero-main-card {
  display: grid;
  grid-template-rows: 1fr;
  gap: 18px;
}

.hero-image-placeholder {
  min-height: 260px;
  border-radius: 22px;
  background: linear-gradient(180deg, #eef2ff 0%, #f9fafb 100%);
  border: 2px dashed #d6d6ec;
  color: #667085;
  display: grid;
  place-items: center;
  font-size: 14px;
  font-weight: 600;
}

.hero-text h1 {
  font-size: 32px;
  margin: 0;
  color: #111827;
}

.hero-text p {
  margin: 12px 0 0;
  color: #4b5563;
  max-width: 520px;
}

.hero-side-cards {
  display: grid;
  gap: 20px;
}

.side-card {
  position: relative;
  min-height: 170px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card-badge {
  font-size: 12px;
  font-weight: 700;
  color: #ef4444;
  margin-bottom: 14px;
}

.card-title {
  font-size: 18px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 6px;
}

.card-author {
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 18px;
}

.card-price {
  font-size: 20px;
  font-weight: 700;
  color: #111827;
}

.card-subtext {
  font-size: 13px;
  color: #6b7280;
}

.book-grid-section {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.section-header h2 {
  margin: 0;
  font-size: 28px;
  color: #111827;
}

.section-header p {
  margin: 6px 0 0;
  color: #6b7280;
}

.book-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
}

.book-card {
  background: white;
  border: 1px solid #e7e7ec;
  border-radius: 20px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.book-image-placeholder {
  min-height: 180px;
  border-radius: 16px;
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  border: 2px dashed #d6d6ec;
  display: grid;
  place-items: center;
  color: #6b7280;
  font-weight: 600;
}

.book-details h3 {
  font-size: 18px;
  margin: 0;
  color: #111827;
}

.book-details .author {
  margin: 6px 0 0;
  color: #6b7280;
}

.book-details .price {
  margin-top: 8px;
  font-size: 16px;
  font-weight: 700;
  color: #111827;
}

.card-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.add-to-cart,
.view-details {
  flex: 1;
  min-width: 110px;
  padding: 10px 14px;
  border-radius: 12px;
  text-align: center;
  cursor: pointer;
  border: none;
  font-weight: 700;
}

.add-to-cart {
  background: #111827;
  color: white;
}

.view-details {
  background: #eef2ff;
  color: #111827;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.add-to-cart:hover {
  background: #0f172a;
}

.view-details:hover {
  background: #e0e7ff;
}

@media (max-width: 1024px) {
  .hero-section {
    grid-template-columns: 1fr;
  }
}
</style>