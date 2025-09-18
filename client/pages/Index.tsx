import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function Index() {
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

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-transparent to-indigo-500/10" />
        <div className="container mx-auto grid gap-8 py-16 md:py-24 lg:grid-cols-2 items-center">
          <div className="reveal">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Learn by Building with ABM EdTech
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-prose">
              Industry-ready internships and practical courses designed to help you build real skills and a standout portfolio.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/internship" className="rounded-md bg-primary px-6 py-3 text-primary-foreground font-medium hover:opacity-90">Explore Internships</Link>
              <Link to="/courses" className="rounded-md border px-6 py-3 hover:bg-muted">Browse Courses</Link>
            </div>
          </div>
          <div className="reveal">
            <div className="relative mx-auto h-[280px] w-full max-w-md rounded-2xl border bg-card p-6 shadow-lg">
              <div className="absolute -top-6 -left-6 h-24 w-24 rounded-full bg-primary/20 blur-2xl" />
              <div className="absolute -bottom-8 -right-6 h-24 w-24 rounded-full bg-indigo-500/20 blur-2xl" />
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 rounded-xl bg-muted p-4">
                  <p className="text-sm font-semibold">Real Projects</p>
                  <p className="text-xs text-muted-foreground">Build and ship features</p>
                </div>
                <div className="rounded-xl bg-muted p-4">
                  <p className="text-sm font-semibold">Mentorship</p>
                  <p className="text-xs text-muted-foreground">Guidance from experts</p>
                </div>
                <div className="rounded-xl bg-muted p-4">
                  <p className="text-sm font-semibold">Portfolio</p>
                  <p className="text-xs text-muted-foreground">Showcase your work</p>
                </div>
                <div className="col-span-2 rounded-xl bg-muted p-4">
                  <p className="text-sm font-semibold">Career Ready</p>
                  <p className="text-xs text-muted-foreground">Get interview-ready</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="container mx-auto py-12">
        <div className="reveal text-center max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold">About ABM EdTech</h2>
          <p className="mt-3 text-muted-foreground">
            We bridge the gap between academia and industry by offering hands-on internships and courses that focus on building, not just theory. Learn modern tools, collaborate, and create.
          </p>
        </div>
      </section>

      {/* Cards */}
      <section className="container mx-auto pb-16">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="group relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition hover:shadow-lg reveal">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/0 via-primary/0 to-primary/10 opacity-0 group-hover:opacity-100 transition" />
            <h3 className="text-xl font-semibold">Internships</h3>
            <p className="mt-2 text-muted-foreground">Contribute to real products with a mentor at your side. Ship features, write code, and learn how teams build software.</p>
            <Link to="/internship" className="mt-4 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">Apply for Internships</Link>
          </article>
          <article className="group relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition hover:shadow-lg reveal">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/0 via-indigo-500/0 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition" />
            <h3 className="text-xl font-semibold">Courses</h3>
            <p className="mt-2 text-muted-foreground">Learn by doing with structured tracks in frontend, backend, and data—complete with projects and feedback.</p>
            <Link to="/courses" className="mt-4 inline-flex items-center rounded-md border px-4 py-2 text-sm font-medium hover:bg-muted">Browse Courses</Link>
          </article>
        </div>
      </section>
    </main>
  );
}
