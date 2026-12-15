<template>
  <div id="app">
    <header>
      <h1>Passportly</h1>
      <p>Welcome! Your travel bucket list starts here :) </p>
    </header>

    <main>
      <p v-if="loading">The destinations are loading...</p>
      <p v-if="error">{{ error }}</p>
      <div v-else>
      <AddDestination @destination-added="getDestinations" />
      <Dashboard :destinations="destinations" />
      <DestinationList :destinations="destinations" @destination-deleted="getDestinations" />
      </div>
    </main>
  </div>
</template>

<script>
import Dashboard from './components/Dashboard.vue'
import DestinationList from './components/DestinationList.vue'
import AddDestination from './components/AddDestinations.vue'

export default {
  name: 'App',

  components: {
    Dashboard,
    DestinationList,
    AddDestination
  },

  data() {
    return {
      destinations: [],
      loading: true,
      error: ''
    }
  },

  mounted() {
    this.getDestinations()
  },

  methods: {
    getDestinations() {
    fetch('https://passportly-backend.onrender.com/api/destinations')
    .then(response => response.json())
    .then(data => {
      this.destinations = data
      this.loading = false
    })
    .catch(error => {
      console.log('There is an error with getting the destinations:', error)
      this.loading = false
      this.error = 'There was an error loading when destinations. Please try again.'
    })
    }
  }
}
</script>

<style>
body {
    background-color: #E8F1ED;
    margin: 0;
}

#app {
  font-family: Arial, sans-serif;
  color: #333;
  margin: 0;
  padding: 30px;
}

header {
  text-align: center;
  padding: 25px;
  background-color: #167D83;
  color: white;
  border-radius: 10px;
}

header h1 {
  color: white;
  margin-bottom: 10px;
}

main {
  margin-top: 30px;
}

</style>
