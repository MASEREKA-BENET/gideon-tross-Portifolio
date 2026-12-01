import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <main className="not-found"><div><span className="section-kicker">404 — PAGE NOT FOUND</span><h1>This page is<br /><em>still taking shape.</em></h1><p>The page you’re looking for isn’t available.</p><Link className="button" href="/"><ArrowLeft size={16} /> Back to home</Link></div></main>;
}
