import StatCard from '../components/StatCard';
import { useEffect, useState } from 'react';
import { projects as sampleProjects } from '../data/projects';

export default function Analytics(){
  const [projects, setProjects] = useState([]);
  const [certificateCount, setCertificateCount] = useState(0);

  useEffect(() => {
    const raw = localStorage.getItem('devhub_projects');
    if (raw) setProjects(JSON.parse(raw));
    else setProjects(sampleProjects);

    const certRaw = localStorage.getItem('devhub_certificates');
    setCertificateCount(certRaw ? JSON.parse(certRaw).length : 0);
  }, []);

  useEffect(() => {
    const projectHandler = (e) => {
      if (e && e.detail) setProjects(e.detail);
      else {
        const raw = localStorage.getItem('devhub_projects');
        if (raw) setProjects(JSON.parse(raw));
      }
    };

    const certHandler = () => {
      const raw = localStorage.getItem('devhub_certificates');
      setCertificateCount(raw ? JSON.parse(raw).length : 0);
    };

    window.addEventListener('devhub_projects_updated', projectHandler);
    window.addEventListener('devhub_certificates_updated', certHandler);
    return () => {
      window.removeEventListener('devhub_projects_updated', projectHandler);
      window.removeEventListener('devhub_certificates_updated', certHandler);
    };
  }, []);

  const total = projects.length;
  const completed = projects.filter(p=> p.status === 'Completed').length;
  const inProgress = projects.filter(p=> p.status === 'In Progress').length;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Analytics</h1>
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard title="Total Projects" value={total} />
        <StatCard title="Projects Completed" value={completed} />
        <StatCard title="Projects In Progress" value={inProgress} />
        <StatCard title="Certificates" value={certificateCount} />
      </div>
    </div>
  )
}
