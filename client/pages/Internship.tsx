import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

interface FormState { name: string; email: string; phone: string; college: string; why: string; }

const roles = [
  { title: 'Frontend Intern', points: ['Build UI with React', 'Collaborate with designers', 'Learn accessibility'] },
  { title: 'Backend Intern', points: ['APIs with Node.js', 'Work with databases', 'Implement auth & testing'] },
  { title: 'Data Intern', points: ['Analyze datasets', 'Create dashboards', 'Explore ML basics'] },
];

const openings = [
  { id: 'fe', title: 'Frontend Intern', summary: 'Work on React components, UI, accessibility.' },
  { id: 'be', title: 'Backend Intern', summary: 'Build Node.js APIs, databases, and testing.' },
];

const benefits = ['Mentorship by industry experts', 'Real-world projects', 'Flexible schedule', 'Certificate & PPO opportunities'];
const process = ['Apply online', 'Shortlisting & assignment', 'Technical interview', 'Final selection'];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Internship() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '', college: '', why: '' });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => {
    return {
      name: form.name.trim() ? '' : 'Name is required',
      email: form.email.trim() ? (emailRegex.test(form.email) ? '' : 'Enter a valid email') : 'Email is required',
      phone: form.phone.trim() ? '' : 'Phone is required',
      college: form.college.trim() ? '' : 'College is required',
      why: form.why.trim().length >= 100 ? '' : 'Answer must be at least 100 characters',
    } as Record<keyof FormState, string>;
  }, [form]);

  const validCount = Object.values(errors).filter((e) => e === '').length;
  const progress = Math.round((validCount / 5) * 100);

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

  const working = () => toast('We are working on it.');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true, college: true, why: true });
    const hasErrors = Object.values(errors).some((m) => m);
    if (!hasErrors) {
      setSubmitted(true);
      alert('Application submitted! We\'ll get back to you soon.');
      setForm({ name: '', email: '', phone: '', college: '', why: '' });
      setTouched({});
    }
  };

  return (
    <main>
      <section className="container mx-auto py-12">
        <div className="grid gap-10 lg:grid-cols-2 items-start">
          <div className="space-y-8">
            <div className="reveal">
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Internships at ABM EdTech</h1>
              <p className="text-muted-foreground mt-2 max-w-prose">Kickstart your career with hands-on experience, mentorship, and real projects that make a difference.</p>
            </div>

            {/* Open positions */}
            <div className="reveal">
              <h2 className="text-xl font-semibold mb-4">Open Positions</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {openings.map((o) => (
                  <article key={o.id} className="rounded-xl border bg-card p-6 shadow-sm">
                    <h3 className="font-semibold">{o.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{o.summary}</p>
                    <button onClick={working} className="mt-4 rounded-md bg-primary px-4 py-2 text-primary-foreground text-sm hover:opacity-90">Apply Now</button>
                  </article>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 reveal">
              {roles.map((r) => (
                <article key={r.title} className="rounded-xl border bg-card p-6 shadow-sm">
                  <h3 className="font-semibold mb-2">{r.title}</h3>
                  <ul className="list-disc ml-5 text-sm text-muted-foreground space-y-1">
                    {r.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </article>
              ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-6 reveal">
              <div className="rounded-xl border bg-card p-6 shadow-sm">
                <h3 className="font-semibold mb-2">Benefits</h3>
                <ul className="list-disc ml-5 text-sm text-muted-foreground space-y-1">
                  {benefits.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
              <div className="rounded-xl border bg-card p-6 shadow-sm">
                <h3 className="font-semibold mb-2">Process</h3>
                <ol className="list-decimal ml-5 text-sm text-muted-foreground space-y-1">
                  {process.map((p) => <li key={p}>{p}</li>)}
                </ol>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-6 shadow-sm reveal">
            <div className="mb-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Application Form</h2>
                <span className="text-sm text-muted-foreground">{progress}% complete</span>
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-muted">
                <div className="h-2 rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} onBlur={() => setTouched({ ...touched, name: true })}
                  className="mt-1 w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary" />
                {touched.name && errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} onBlur={() => setTouched({ ...touched, email: true })}
                    className="mt-1 w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary" />
                  {touched.email && errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium">Phone</label>
                  <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} onBlur={() => setTouched({ ...touched, phone: true })}
                    className="mt-1 w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary" />
                  {touched.phone && errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone}</p>}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">College</label>
                <input value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} onBlur={() => setTouched({ ...touched, college: true })}
                  className="mt-1 w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary" />
                {touched.college && errors.college && <p className="text-sm text-destructive mt-1">{errors.college}</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Why ABM EdTech?</label>
                <textarea rows={6} value={form.why} onChange={(e) => setForm({ ...form, why: e.target.value })} onBlur={() => setTouched({ ...touched, why: true })}
                  className="mt-1 w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary" />
                <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
                  <span>Min 100 characters</span>
                  <span>{form.why.trim().length}/100</span>
                </div>
                {touched.why && errors.why && <p className="text-sm text-destructive mt-1">{errors.why}</p>}
              </div>
              <div className="pt-2 flex justify-end">
                <button type="submit" className="rounded-md bg-primary px-5 py-2.5 text-primary-foreground text-sm font-medium hover:opacity-90 disabled:opacity-50" disabled={Object.values(errors).some(Boolean)}>Submit Application</button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
