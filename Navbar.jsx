import { Link } from "react-router-dom";

export default function Navbar(){
  return (
    <div className="nav">
      <h3>StudyGuard AI</h3>
      <div className="nav-links">
        <Link to="/auth"><button className="btn btn-outline">Login</button></Link>
        <Link to="/auth"><button className="btn btn-primary">Get Started</button></Link>
      </div>
    </div>
  )
}