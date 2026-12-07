<template>
  <div class="add-destination">
    <h2>Add a New Destination</h2>

    <p class="form-description">You can add a new place to your travel bucket list!</p>

    <form @submit.prevent="addDestination">
    <div class="form-group">
      <label>Destination Name</label>
      <input type="text" v-model="destinationName" placeholder="Example: London">
    </div>

    <div class="form-group">
      <label>Country</label>
      <input type="text" v-model="country" placeholder="Example: England">
    </div>

    <div class="form-group full width">
      <label>Description</label>
      <textarea v-model="description" placeholder="Tell me about this destination"></textarea>
    </div>

    <div class="form-group">
      <label>Estimated Budget</label>
      <input type="number" v-model="estimatedBudget" placeholder="Example: 2000">
    </div>

    <div class="form-group">
      <label>Preferred Season</label>
      <select v-model="preferredSeason">
        <option value="">Select a season</option>
        <option>Spring</option>
        <option>Summer</option>
        <option>Fall</option>
        <option>Winter</option>
      </select>
    </div>

    <div class="form-group">
      <label>Travel Date</label>
      <input type="date" v-model="travelDate">
    </div>

      <button type="submit">Add Destination</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'AddDestination',

  data() {
    return {
        destinationName: '',
        country: '',
        description: '',
        estimatedBudget: '',
        preferredSeason: '',
        travelDate: ''
    }
  },

  methods: {
    addDestination() {
        let newDestination = {
            destinationName: this.destinationName,
            country: this.country,
            description: this.description,
            estimatedBudget: Number(this.estimatedBudget),
            preferredSeason: this.preferredSeason,
            visitStatus: 'Planning',
            travelDate: this.travelDate,
            image: ''
        }

        fetch('http://localhost:3000/api/destinations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newDestination)
      })
        .then(response => response.json())
        .then(() => {
          alert('Destination added successfully!')
          this.$emit('destination-added')
        })
        .catch(error => {
          console.log('There was an error when adding the destination:', error)
          alert('The destination could not be added. Please try again.')
        })
    }
  }
}
</script>

<style>
.add-destination {
  background-color: #f4f8f6;
  padding: 30px;
  border-radius: 12px;
  max-width: 850px;
  margin: 30px auto;
}

.add-destination h2 {
  color: #24545a;
  margin-top: 0;
  margin-bottom: 8px;
}

.form-description {
  color: #666;
  margin-bottom: 25px;
}

.add-destination form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-weight: bold;
  color: #333;
}

.form-group input,

.form-group textarea,

.form-group select {
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 15px;
  font-family: Arial, sans-serif;
  width: 100%;
  box-sizing: border-box;
}

.form-group textarea {
  height: 100px;
  resize: vertical;
}

.full-width {
  grid-column: 1 / 3;
}

.add-destination button {
  background-color: #24545a;
  color: white;
  padding: 12px 25px;
  border: none;
  border-radius: 6px;
  font-size: 15px;
  cursor: pointer;
}

.add-destination button:hover {
  background-color: #193f44;
}

@media (max-width: 600px) {
  .add-destination form {
    grid-template-columns: 1fr;
  }

  .full-width {
    grid-column: 1;
  }
}
</style>