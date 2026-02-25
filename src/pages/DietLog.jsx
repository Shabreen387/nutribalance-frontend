export default function DietLog() {
  return (
    <div className="page-container">
      <div className="card">
        <h2>Diet Log</h2>

        <input className="input" placeholder="Food name" />
        <input className="input" placeholder="Quantity" />

        <button className="btn">Add</button>
      </div>
    </div>
  );
}