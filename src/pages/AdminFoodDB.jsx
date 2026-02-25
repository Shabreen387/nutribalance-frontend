export default function AdminFoodDB() {
  return (
    <div className="page-container">
      <div className="card">
        <h2>Food Database</h2>

        <table style={{ width: "100%" }}>
          <tr>
            <th>Food</th>
            <th>Calories</th>
          </tr>
          <tr>
            <td>Spinach</td>
            <td>23</td>
          </tr>
        </table>
      </div>
    </div>
  );
}