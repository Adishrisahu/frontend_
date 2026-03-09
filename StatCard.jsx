export default function StatCard({title, value}){
  return (
    <div className="card">
      <div className="muted">{title}</div>
      <div className="stat">{value}</div>
    </div>
  )
}