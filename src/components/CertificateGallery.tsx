"use client";

import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";
import type { Certificate } from "@/data/certificates";

export function CertificateGallery({ certificates }: { certificates: Certificate[] }) {
  const [selected, setSelected] = useState<Certificate | null>(null);
  if (certificates.length === 0) {
    return <div className="certificate-empty"><div className="certificate-outline"><span className="certificate-mark">✳</span><span>CERTIFICATE PREVIEW</span></div><p>Certificate details coming soon</p><span>Actual certificates and achievement information will appear here.</span></div>;
  }
  return <>
    <div className="certificate-list">{certificates.map((certificate) => <button className="certificate-card" key={`${certificate.title}-${certificate.year}`} type="button" onClick={() => setSelected(certificate)} aria-label={`Enlarge ${certificate.title}`}><Image src={certificate.image} alt={`${certificate.title} certificate`} width={700} height={500} /><span><strong>{certificate.title}</strong><small>{certificate.institution} · {certificate.year}</small></span></button>)}</div>
    {selected && <div className="certificate-modal" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}><button className="certificate-close" type="button" onClick={() => setSelected(null)} aria-label="Close certificate preview"><X /></button><Image src={selected.image} alt={`${selected.title} certificate enlarged`} width={1400} height={1000} onClick={(event) => event.stopPropagation()} /><p>{selected.title} · {selected.institution} · {selected.year}</p></div>}
  </>;
}
