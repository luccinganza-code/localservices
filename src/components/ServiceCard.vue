<script setup>
const services = [
  {
    id: 1,
    name: 'Plumbing',
    description: 'Professional plumbing services near you.',
    image:
      'https://images.unsplash.com/photo-1585704032915-c3400ca199e7'
  },

  {
    id: 2,
    name: 'Electrician',
    description: 'Trusted electrical repair and installation.',
    image:
      'https://images.unsplash.com/photo-1621905252507-b35492cc74b4'
  },

  {
    id: 3,
    name: 'Cleaning',
    description: 'Home and office cleaning services.',
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952'
  },

  {
    id: 4,
    name: 'Painting',
    description: 'Interior and exterior painting experts.',
    image:
      'https://images.unsplash.com/photo-1562259949-e8e7689d7828'
  }
]
</script>

<template>
  <div class="services-container">

    <div
      class="service-card"
      v-for="service in services"
      :key="service.id"
    >

      <img
        :src="service.image"
        :alt="service.name"
        class="service-image"
      />

      <div class="content">

        <h2>{{ service.name }}</h2>

        <p>
          {{ service.description }}
        </p>

        <router-link :to="`/service/${service.id}`">

          <button>
            View Service
          </button>

        </router-link>

      </div>

    </div>

  </div>
</template>

<style scoped>
.services-container{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
  gap:25px;
  padding:40px;
  background:#f5f5f5;
}

.service-card{
  background:white;
  border-radius:20px;
  overflow:hidden;
  box-shadow:0 5px 20px rgba(0,0,0,0.1);
  transition:0.3s;
}

.service-card:hover{
  transform:translateY(-5px);
}

.service-image{
  width:100%;
  height:220px;
  object-fit:cover;
}

.content{
  padding:20px;
}

h2{
  margin-bottom:10px;
  font-size:24px;
}

p{
  color:#555;
  margin-bottom:20px;
}

button{
  padding:12px 20px;
  border:none;
  background:black;
  color:white;
  border-radius:10px;
  cursor:pointer;
  font-size:16px;
  transition:0.3s;
}

button:hover{
  background:#333;
}
</style>