import { useEffect, useState } from 'react';
import { certificates as sampleCertificates } from '../data/certificates';
import CertificateCard from '../components/CertificateCard';

export default function Certificates(){
  const [certificates, setCertificates] = useState([]);
  const [title, setTitle] = useState('');
  const [org, setOrg] = useState('');
  const [date, setDate] = useState('');
  const [link, setLink] = useState('');
  const [fileData, setFileData] = useState(null);
  const [fileName, setFileName] = useState('');

  useEffect(() => {
    const raw = localStorage.getItem('devhub_certificates');
    if (raw) setCertificates(JSON.parse(raw));
    else setCertificates(sampleCertificates);
  }, []);

  useEffect(() => {
    localStorage.setItem('devhub_certificates', JSON.stringify(certificates));
    try {
      window.dispatchEvent(new CustomEvent('devhub_certificates_updated', { detail: certificates }));
    } catch {}
  }, [certificates]);

  function addCertificate(e) {
    e.preventDefault();
    if (!title.trim() || !org.trim()) return;
    const newCert = {
      id: Date.now(),
      title: title.trim(),
      org: org.trim(),
      date: date || new Date().toISOString().slice(0, 10),
      link: fileData || (link.trim() || '#'),
      fileName: fileName,
    };
    setCertificates((s) => [newCert, ...s]);
    setTitle('');
    setOrg('');
    setDate('');
    setLink('');
    setFileData(null);
    setFileName('');
  }

  function handleFileChange(e){
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    setFileName(f.name);
    const reader = new FileReader();
    reader.onload = () => setFileData(reader.result);
    reader.readAsDataURL(f);
  }

  function deleteCertificate(id) {
    setCertificates((s) => s.filter((c) => c.id !== id));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Certificates</h1>
        <p className="text-gray-300 mt-2">Upload your certificates and remove any old entries.</p>
      </div>

      <form onSubmit={addCertificate} className="grid gap-3 bg-card p-6 rounded border border-border text-white max-w-2xl">
        <div className="grid md:grid-cols-2 gap-3">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Certificate title" className="w-full bg-gray-900 p-3 rounded border border-border" />
          <input value={org} onChange={(e) => setOrg(e.target.value)} placeholder="Issuing organization" className="w-full bg-gray-900 p-3 rounded border border-border" />
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full bg-gray-900 p-3 rounded border border-border" />
          <input type="file" accept="application/pdf" onChange={handleFileChange} className="w-full bg-gray-900 p-3 rounded border border-border" />
        </div>
        <button type="submit" className="w-full md:w-auto px-4 py-2 bg-primary text-black rounded">Upload certificate</button>
      </form>

      <div className="grid md:grid-cols-3 gap-4">
        {certificates.map((cert) => (
          <CertificateCard key={cert.id} cert={cert} onDelete={() => deleteCertificate(cert.id)} />
        ))}
      </div>
    </div>
  )
}
