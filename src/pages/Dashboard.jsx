import StatCard from "../components/StatCard";
import ProjectCard from "../components/ProjectCard";
import RepoCard from "../components/RepoCard";
import { projects as sampleProjects } from "../data/projects";
import { useState, useEffect } from "react";
import { skills as sampleSkills } from '../data/skills';

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [certificateCount, setCertificateCount] = useState(0);

  useEffect(() => {
    const raw = localStorage.getItem('devhub_skills');
    if (raw) setSkills(JSON.parse(raw));
    else setSkills(sampleSkills);
  }, []);

  useEffect(() => {
    const certRaw = localStorage.getItem('devhub_certificates');
    if (certRaw) setCertificateCount(JSON.parse(certRaw).length);
    else setCertificateCount(0);

    const certHandler = () => {
      const certRaw = localStorage.getItem('devhub_certificates');
      setCertificateCount(certRaw ? JSON.parse(certRaw).length : 0);
    };
    window.addEventListener('devhub_certificates_updated', certHandler);
    return () => window.removeEventListener('devhub_certificates_updated', certHandler);
  }, []);

  useEffect(() => {
    const raw = localStorage.getItem('devhub_projects');
    if (raw) setProjects(JSON.parse(raw));
    else setProjects(sampleProjects);

    const handler = (e) => {
      if (e && e.detail) setProjects(e.detail || []);
      else {
        const r = localStorage.getItem('devhub_projects');
        if (r) setProjects(JSON.parse(r));
      }
    };
    window.addEventListener('devhub_projects_updated', handler);
    return () => window.removeEventListener('devhub_projects_updated', handler);
  }, []);

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-3xl font-semibold">Welcome Back, Developer</h1>
        <p className="text-gray-300 mt-2">Track your coding journey, projects and learning progress.</p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Projects" value={projects.length} icon="" />
        <StatCard title="Certificates" value={certificateCount} icon="" />
        <StatCard title="Learning" value={skills.length} icon="" />
        <StatCard title="Coding Streak" value={24 + " Days"} icon="" />
      </section>

      <section className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div>
            <h2 className="text-xl font-semibold mb-2">Recent Projects</h2>
            <div className="grid gap-3">
              {projects.slice(0, 3).map((p) => (
                <ProjectCard key={p.id} project={p} showActions={false} />
              ))}
            </div>
          </div>

          
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Learning</h2>
          {skills.map(s => (
            <div key={s.id} className="bg-card p-3 rounded border border-border text-white flex items-center justify-between">
              <div>
                <div className="font-semibold">{s.name}</div>
              </div>
              <div className="text-sm px-3 py-1 rounded bg-gray-800">{s.status}</div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
