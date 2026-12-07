<template>
    <div class="destination-list">
        <h2>My Travel Destination</h2>
        <p>Here are the places on my travel bucket list!</p>

        <input type="text"
        v-model="searchDestination"
        placeholder="Search destination...">

        <div v-if="deletedDestination" class="undo-message">
        <p>{{ deletedDestination.destinationName }} was deleted.</p>
        <button @click="undoDelete">Undo</button>
        </div>

        <p v-if="filteredDestinations.length === 0">
            There were no destinations found.
        </p>

    <div v-else>
        <div class= "destination-card" v-for="destination in filteredDestinations" :key="destination._id">
            <h3>{{ destination.destinationName }}</h3>
            <p>{{ destination.country }}</p>

            <label>Visit Status:</label>
            <select v-model="destination.visitStatus" @change="updateStatus(destination)">
                <option>Planning</option>
                <option>Visited</option>
            </select>

            <p>{{ destination.description }}</p>
            <p>Estimated Budget: ${{ destination.estimatedBudget }}</p>
            <p>Preferred Season: {{ destination.preferredSeason }}</p>
            <p>Travel Date: {{ destination.travelDate }}</p>
            <img v-if="destination.image" :src="destination.image" :alt="destination.destinationName" class ="destination-image">
            <button @click="deleteDestination(destination._id)">Delete</button>
            </div>
        </div> 
    </div>
</template>

<script>
export default {
    name: 'DestinationList',

    props: {
        destinations: {
            type: Array,
            required: true
        }
    },

    data() {
    return {
        searchDestination: '',
        deletedDestination: null
    }
},

    computed: {
        filteredDestinations(){
            return this.destinations.filter(destination => destination.destinationName.toLowerCase().includes(this.searchDestination.toLowerCase()) ||destination.country.toLowerCase().includes(this.searchDestination.toLowerCase())
            )
        }
    },

    methods: {
        deleteDestination(id) {
            this.deletedDestination = this.destinations.find(destination => destination._id === id);
            fetch(`http://localhost:3000/api/destinations/${id}`, {
                method: 'DELETE'
            })
            .then(response => response.json())
            .then(() => {
                this.$emit('destination-deleted')
            })
            .catch(error => {
                console.log('There was an error with deleting the destination:', error)
            })
    },

    undoDelete() {
            fetch(`http://localhost:3000/api/destinations/undo/${this.deletedDestination._id}`, {
                method: 'PUT'
            })
            .then(response => response.json())
            .then(() => {
                this.deletedDestination = null;
                this.$emit('destination-deleted');
            })
            .catch(error => {
                console.log('There was an error restoring the destination:', error);
            })
        },

    updateStatus(destination) {
        fetch(`http://localhost:3000/api/destinations/${destination._id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(destination)
        })
        .then(response => response.json())
        .then(() => {
            console.log('The visit status has updated successfully!')
        })
        .catch(error => {
            console.log('There is an error with updating the visit status:', error)
        })
       }
    }
}
</script>

<style>
.destination-list {
    margin-top: 30px;
}

.destination-list input {
    width: 100%;
    padding: 12px;
    margin-bottom: 20px;
    border: 2px solid #A9C49A;
    border-radius: 8px;
    background-color: white;
    font-size: 15px;
    box-sizing: border-box;
}

.destination-list input:focus {
    outline: none;
    border-color: #167D83;
}

.destination-card {
    background-color: #FFFFFF;
    padding: 20px;
    margin-bottom: 45px;
    border-radius: 10px;
    border: 4px solid  #D7E5DF; 
}

.destination-card h3 {
    color: #24545a;
    margin-top: 0;
}

.destination-card p {
    color: #555;
}

.destination-image {
    width: 100%;
    height: 350px;
    object-fit: contain;
    display: block;
    margin-top: 20px;
    border-radius: 8px;
}

.destination-card button {
    background-color: #A9C49A;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
}

.undo-message {
    background-color: #E8F1ED;
    padding: 10px 20px;
    margin-bottom: 20px;
    border-radius: 8px;
}

.undo-message button {
    background-color: #A9C49A;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
}
</style>