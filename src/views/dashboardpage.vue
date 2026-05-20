<template>
  <div class="dashboard">
    
    <!-- Sidebar -->
    <aside class="sidebar">
      <h2>Local Services</h2>

      <ul>
        <li>Dashboard</li>
        <li>Services</li>
        <li>Bookings</li>
        <li>Customers</li>
        <li>Settings</li>
      </ul>
    </aside>

    <!-- Main Content -->
    <main class="main-content">

      <!-- Header -->
      <header class="header">
        <h1>Dashboard</h1>

        <button class="logout-btn">
          Logout
        </button>
      </header>

      <!-- Cards -->
      <section class="cards">

        <div class="card">
          <h3>Total Services</h3>
          <p>24</p>
        </div>

        <div class="card">
          <h3>Total Bookings</h3>
          <p>156</p>
        </div>

        <div class="card">
          <h3>Customers</h3>
          <p>89</p>
        </div>

        <div class="card">
          <h3>Revenue</h3>
          <p>$4,500</p>
        </div>

      </section>

      <!-- Recent Services -->
      <section class="recent-services">
        <h2>Recent Services</h2>

        <table>
          <thead>
            <tr>
              <th>Service</th>
              <th>Provider</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Plumbing</td>
              <td>John Doe</td>
              <td>Completed</td>
            </tr>

            <tr>
              <td>Cleaning</td>
              <td>Jane Smith</td>
              <td>Pending</td>
            </tr>

            <tr>
              <td>Painting</td>
              <td>Eric David</td>
              <td>Completed</td>
            </tr>
          </tbody>
        </table>
      </section>

    </main>

  </div>
</template>

<script>
export default {
  name: 'DashboardPage'
}
</script>

<style scoped>

.dashboard{
  display:flex;
  min-height:100vh;
  font-family:Arial, sans-serif;
}

/* Sidebar */

.sidebar{
  width:250px;
  background:#1e293b;
  color:white;
  padding:20px;
}

.sidebar h2{
  margin-bottom:30px;
}

.sidebar ul{
  list-style:none;
  padding:0;
}

.sidebar li{
  margin:15px 0;
  cursor:pointer;
}

/* Main Content */

.main-content{
  flex:1;
  background:#f1f5f9;
  padding:20px;
}

/* Header */

.header{
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:30px;
}

.logout-btn{
  background:#ef4444;
  color:white;
  border:none;
  padding:10px 16px;
  border-radius:6px;
  cursor:pointer;
}

/* Cards */

.cards{
  display:grid;
  grid-template-columns:repeat(auto-fit, minmax(200px,1fr));
  gap:20px;
  margin-bottom:40px;
}

.card{
  background:white;
  padding:20px;
  border-radius:10px;
  box-shadow:0 2px 5px rgba(0,0,0,0.1);
}

.card h3{
  margin-bottom:10px;
}

.card p{
  font-size:28px;
  font-weight:bold;
  color:#2563eb;
}

/* Table */

.recent-services{
  background:white;
  padding:20px;
  border-radius:10px;
  box-shadow:0 2px 5px rgba(0,0,0,0.1);
}

table{
  width:100%;
  border-collapse:collapse;
  margin-top:20px;
}

th,
td{
  padding:12px;
  text-align:left;
  border-bottom:1px solid #ddd;
}

th{
  background:#2563eb;
  color:white;
}

</style>