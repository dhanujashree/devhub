export default function CertificateCard({ cert, onDelete }) {
  const isDataPdf = cert.link && typeof cert.link === 'string' && cert.link.startsWith('data:application/pdf');

  return (
    <div className="bg-card p-4 rounded-lg border border-border text-white">
      <div className="font-semibold">{cert.title}</div>
      <div className="text-sm text-gray-300">{cert.org} • {cert.date}</div>
      {isDataPdf ? (
        <div className="mt-3">
          <a href={cert.link} target="_blank" rel="noreferrer" download={cert.fileName || 'certificate.pdf'} className="text-primary">View / Download PDF</a>
        </div>
      ) : cert.link && cert.link !== '#' ? (
        <div className="mt-3">
          <a href={cert.link} target="_blank" rel="noreferrer" className="text-primary">View Certificate</a>
        </div>
      ) : null}
      {onDelete && (
        <button onClick={onDelete} className="mt-4 px-3 py-2 rounded bg-red-600 text-sm">Delete</button>
      )}
    </div>
  );
}
