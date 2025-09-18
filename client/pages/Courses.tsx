import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Course { id: string; title: string; description: string; details: string; }

const COURSES: Course[] = [
  {
    id: 'fe',
    title: 'Frontend Development',
    description: 'React, TypeScript, Tailwind CSS, modern tooling',
    details: 'Master component-driven development, state management, performance optimization, accessibility, and modern tooling. Build production-grade UIs with best practices.'
  },
  {
    id: 'be',
    title: 'Backend & APIs',
    description: 'Node.js, Express, databases, API design',
    details: 'Design and build scalable REST APIs, integrate databases, add authentication, testing, and deploy to cloud with CI/CD.'
  },
  {
    id: 'ds',
    title: 'Data Science Foundations',
    description: 'Python, data analysis, visualization',
    details: 'Hands-on introduction to data wrangling, visualization, and basic ML concepts with practical projects.'
  },
];

export default function Courses() {
  // scroll reveal
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('show');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const working = () => toast("We are working on it.");

  return (
    <main className="min-h-[70vh]">
      <section className="container mx-auto py-12">
        <div className="mb-8 text-center reveal">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Courses</h1>
          <p className="text-muted-foreground mt-2">Choose your track and start learning by building.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((c) => (
            <article key={c.id} className={cn("group relative rounded-xl border bg-card p-6 shadow-sm transition hover:shadow-lg reveal")}
              onClick={working}>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-primary/0 via-primary/0 to-primary/10 opacity-0 group-hover:opacity-100 transition" />
              <h3 className="text-xl font-semibold mb-2">{c.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{c.description}</p>
              <div className="flex items-center justify-between">
                <button className="rounded-md bg-primary px-4 py-2 text-primary-foreground text-sm hover:opacity-90" onClick={(e) => { e.stopPropagation(); working(); }}>Apply Now</button>
                <button className="text-primary text-sm hover:underline" onClick={(e) => { e.stopPropagation(); working(); }}>More details</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
