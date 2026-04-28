<template>
  <div class="book-detail">
    <div v-if="book">
      <router-link to="/" class="page-back">← Back </router-link>
      <img :src="book.image" :alt="book.title" class="book-image" />
      <h1>{{ book.title }}</h1>
      <p>by {{ book.author }}</p>
      <p class="price">${{ book.price }}</p>
      <p>{{ book.description }}</p>
      <button @click="addToCart(book)" class="add-to-cart">Add to Cart</button>
      <router-link to="/" class="back-link">Back to Home</router-link>
    </div>
    <div v-else>
      <p>Book not found.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const route = useRoute()
const cartStore = useCartStore()

const books = ref([
  {
    id: 1,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    price: 10.99,
    image: 'https://via.placeholder.com/150x200?text=Book+1',
    description: 'A classic novel about the American Dream.'
  },
  {
    id: 2,
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    price: 12.99,
    image: 'https://via.placeholder.com/150x200?text=Book+2',
    description: 'A story of racial injustice and childhood innocence.'
  },
  {
    id: 3,
    title: '1984',
    author: 'George Orwell',
    price: 9.99,
    image: 'https://via.placeholder.com/150x200?text=Book+3',
    description: 'A dystopian novel about totalitarianism.'
  },
  {
    id: 4,
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    price: 11.99,
    image: 'https://via.placeholder.com/150x200?text=Book+4',
    description: 'A romantic novel of manners.'
  }
])

const book = computed(() => {
  const id = parseInt(route.params.id)
  return books.value.find(b => b.id === id)
})

const addToCart = (book) => {
  cartStore.addToCart(book)
  alert(`${book.title} added to cart!`)
}
</script>

<style scoped>
.book-detail {
  padding: 20px;
  text-align: center;
}

.book-image {
  width: 200px;
  height: 300px;
  object-fit: cover;
}

.price {
  font-weight: bold;
  color: #007bff;
  font-size: 1.2em;
}

.add-to-cart {
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
  border: none;
  cursor: pointer;
  margin: 10px;
}

.add-to-cart:hover {
  background-color: #0056b3;
}

.back-link,
.page-back {
  display: inline-block;
  margin-top: 20px;
  color: #007bff;
  text-decoration: none;
}
</style>