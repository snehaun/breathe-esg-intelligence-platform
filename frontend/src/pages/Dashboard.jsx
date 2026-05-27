import UploadPage from "./UploadPage";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {

  const [emissions, setEmissions] = useState([]);
  const [showSuspicious, setShowSuspicious] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchEmissions();
  }, []);

  const fetchEmissions = async () => {
    try {
      const response = await api.get("emissions/");
      setEmissions(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const totalRecords = emissions.length;

  const suspiciousRecords = emissions.filter(
    (item) => item.is_suspicious
  ).length;


 const filteredEmissions = emissions.filter((item) => {

  const matchesSuspicious =
    showSuspicious ? item.is_suspicious : true;

  const matchesSearch =
    item.activity_type
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase()) ||

    item.category
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());

  return matchesSuspicious && matchesSearch;
});
  const totalEmission = emissions.reduce(
    (sum, item) => sum + Number(item.emissions_kg_co2e || 0),
    0
  );

  const chartData = emissions.map((item) => ({
  name: item.activity_type,
  emissions: item.emissions_kg_co2e
}));

  return (

    <div style={{ display: "flex" }}>

      {/* Sidebar */}

      <div
        style={{
          width: "220px",
          backgroundColor: "#1e293b",
          color: "white",
          minHeight: "100vh",
          padding: "20px"
        }}
      >

        <h2>Breathe ESG</h2>

        <ul style={{ listStyle: "none", padding: 0 }}>

          <li style={menuItem}>Dashboard</li>

          <li style={menuItem}>Emission Records</li>

          <li style={menuItem}>Suspicious Data</li>

          <li style={menuItem}>Audit Logs</li>

        </ul>

      </div>

      {/* Main Content */}

      <div style={{ flex: 1, padding: "20px" }}>

        <h1>ESG Analyst Dashboard</h1>
          <UploadPage />

        {/* Cards */}

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "20px",
            marginBottom: "30px"
          }}
        >

         <div style={{ ...cardStyle, backgroundColor: "#dbeafe" }}>
            <h3>Total Records</h3>
            <p>{totalRecords}</p>
          </div>

          <div style={{ ...cardStyle, backgroundColor: "#fee2e2" }}>
            <h3>Suspicious Records</h3>
            <p>{suspiciousRecords}</p>
          </div>

         <div style={{ ...cardStyle, backgroundColor: "#dcfce7" }}>
            <h3>Total Emissions</h3>
            <p>{totalEmission} kg CO2e</p>
          </div>

        </div>


        <button
  onClick={() => setShowSuspicious(!showSuspicious)}
  style={{
    marginBottom: "20px",
    padding: "10px 15px",
    backgroundColor: "#1e293b",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }}
>
  {showSuspicious
    ? "Show All Records"
    : "Show Suspicious Only"}
</button>

        <input
  type="text"
  placeholder="Search activity or category..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  style={{
    padding: "10px",
    width: "300px",
    marginBottom: "20px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    marginRight: "15px"
  }}
/>
       <div
  style={{
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "30px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
  }}
>

  <h2>Emission Overview</h2>

  <ResponsiveContainer width="100%" height={300}>

    <BarChart data={chartData}>

      <XAxis dataKey="name" />

      <YAxis />

      <Tooltip />

      <Bar dataKey="emissions" fill="#2563eb" />

    </BarChart>

  </ResponsiveContainer>

</div>
        {/* Table */}

        <table
          border="1"
          cellPadding="10"
          style={{
            borderCollapse: "collapse",
            width: "100%",
            backgroundColor: "white"
          }}
        >

          <thead>
            <tr>
              <th>Category</th>
              <th>Activity</th>
              <th>Quantity</th>
              <th>Unit</th>
              <th>CO2e</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {emissions.length === 0 ? (

              <tr>
                <td colSpan="7">
                  No records found.
                </td>
              </tr>

            ) : (

              filteredEmissions.map((item) => (

                <tr key={item.id}>

                  <td>{item.category}</td>

                  <td>{item.activity_type}</td>

                  <td>{item.quantity}</td>

                  <td>{item.unit}</td>

                  <td>{item.emissions_kg_co2e}</td>

                  <td>
                    {item.is_suspicious ? (
                      <span style={{ color: "red" }}>
                        Suspicious
                      </span>
                    ) : (
                      <span style={{ color: "green" }}>
                        Normal
                      </span>
                    )}
                  </td>

                  <td>

                    <button style={approveButton}>
                      Approve
                    </button>

                    <button style={rejectButton}>
                      Reject
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

        <div
  style={{
    marginTop: "40px",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
  }}
>

  <h2>Recent Alerts</h2>

  {emissions.filter((item) => item.is_suspicious).length === 0 ? (

    <p>No suspicious records detected.</p>

  ) : (

    emissions
      .filter((item) => item.is_suspicious)
      .map((item) => (

        <div
          key={item.id}
          style={{
            borderBottom: "1px solid #eee",
            padding: "10px 0"
          }}
        >

          <strong>{item.activity_type}</strong>

          <p>
            High emission quantity detected:
            {item.quantity} {item.unit}
          </p>

        </div>

      ))

  )}

</div>

      </div>

    </div>
  );
}

const menuItem = {
  padding: "12px 0",
  cursor: "pointer"
};

const cardStyle = {
  border: "1px solid #ccc",
  padding: "20px",
  borderRadius: "10px",
  minWidth: "220px",
  backgroundColor: "white",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};

const approveButton = {
  backgroundColor: "green",
  color: "white",
  border: "none",
  padding: "5px 10px",
  marginRight: "10px",
  borderRadius: "5px",
  cursor: "pointer"
};

const rejectButton = {
  backgroundColor: "red",
  color: "white",
  border: "none",
  padding: "5px 10px",
  borderRadius: "5px",
  cursor: "pointer"
};

export default Dashboard;