export default function FeatureCard({icon, title, desc}){
  return (
    <div className="card">
      <div>{icon}</div>
      <h4>{title}</h4>
      <p className="muted">{desc}</p>
    </div>
  )
}