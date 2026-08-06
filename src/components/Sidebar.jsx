import { Link } from "react-router-dom";

export default function Sidebar(){
  return (
    <div className="text-white">
      <div className="text-2xl font-bold mb-6">DevHub</div>
      <nav className="flex flex-col gap-2">
        <Link to="/" className="sidebar-link">Dashboard</Link>
        <Link to="/profile" className="sidebar-link">Profile</Link>
        <Link to="/github" className="sidebar-link">GitHub</Link>
        <Link to="/projects" className="sidebar-link">Projects</Link>
        <Link to="/learning" className="sidebar-link">Learning</Link>
        <Link to="/certificates" className="sidebar-link">Certificates</Link>
        <Link to="/goals" className="sidebar-link">Goals</Link>
        <Link to="/notes" className="sidebar-link">Notes</Link>
        <Link to="/analytics" className="sidebar-link">Analytics</Link>
        <Link to="/settings" className="sidebar-link">Settings</Link>
      </nav>
    </div>
  )
}
