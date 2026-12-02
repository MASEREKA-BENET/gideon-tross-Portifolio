import { Navbar } from "@/components/Navbar";
import { About, Certificates, Hero, Projects, Services, Skills, Testimonials } from "@/components/Sections";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";

export default function HomePage() {
  return <><a className="skip-link" href="#main">Skip to content</a><Navbar /><main id="main"><Hero /><About /><Skills /><Services /><Projects /><Certificates /><Testimonials /><Contact /></main><Footer /><FloatingActions /></>;
}
