<template>
    <div class="dashboard">
    <h2>My Travel Dashboard</h2>
    <p>Here you can keep track of your travel plans and adventures!</p>

    <div class="stats">
        <div class="stat-card">
            <h3>Total Destinations</h3>
            <p>{{ destinations.length }}</p>
        </div>

        <div class="stat-card">
            <h3>Planning</h3>
            <p>{{ planningCount }} </p> 
        </div>

        <div class="stat-card">
            <h3>Visited</h3>
            <p>{{ visitedCount }}</p>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'TravelDashboard',

    props: {
        destinations: {
            type: Array,
            required: true
        }
    },

    computed: {
        planningCount() {
            return this.destinations.filter(destination => destination.visitStatus === 'Planning').length;
        },
    
    visitedCount() {
        return this.destinations.filter(destination => destination.visitStatus === 'Visited').length;
        }
    }
}
</script>

<style>
.dashboard {
    margin-top: 30px;
}

.stats {
    display: flex;
    gap: 20px;
    margin-top: 20px;
}

.stat-card {
    flex: 1;
    padding: 20px;
    background-color: #FFFFFF;
    border-radius: 10px;
    text-align: center;
}

.stat-card h3 {
    color: #24545A;
}

.stat-card p {
    font-size: 28px;
    font-weight: bold;
    color: #24545A;
}

@media (max-width: 600px) {
    .stats {
        flex-direction: column;
    }
}
</style>