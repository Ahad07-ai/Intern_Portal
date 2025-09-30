import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "@/hooks/use-toast";
import { CheckCircle2 } from "lucide-react";

export default function Index() {
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [intro, setIntro] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setIntro(false), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-dvh relative">
      {intro && (
        <div className="absolute inset-0 z-50 grid place-items-center bg-background">
          <div className="animate-in fade-in zoom-in duration-700 text-center">
            <div className="inline-grid place-items-center h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-accent text-white shadow-lg">
              <svg viewBox="0 0 24 24" className="h-8 w-8">
                <path d="M3 18c3-2.5 6-3.5 9-3.5S18 15.5 21 18M3 18V6m18 12V6m0 0C18 8.5 15 9.5 12 9.5S6 8.5 3 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="mt-4 font-semibold tracking-tight">Intern Bridge</div>
          </div>
        </div>
      )}
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_-10%,hsl(var(--primary)/0.18)_0%,transparent_60%)]" />
        <div className="container relative py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14 items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground bg-secondary">
                <span className="size-1.5 rounded-full bg-primary" />
                Campus Internship & Placement Portal
              </span>
              <h1 className="mt-5 text-4xl/tight font-extrabold tracking-tight sm:text-5xl/tight">
                Build your career with <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Intern Bridge</span>
              </h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-prose">
                One platform for students, mentors, placement cells, and recruiters. Discover verified opportunities, track applications in real time, and drive outcomes with data.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="lg" className="bg-gradient-to-r from-primary to-accent border-0 px-6">Login</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{authMode === "login" ? "Welcome back" : "Create your account"}</DialogTitle>
                      <DialogDescription>
                        {authMode === "login" ? "Access your dashboard" : "Join Intern Bridge to get started"}
                      </DialogDescription>
                    </DialogHeader>
                    <form className="grid gap-3">
                      <Input placeholder="Email" type="email" required />
                      <Input placeholder="Password" type="password" required />
                      {authMode === "signup" && (
                        <Input placeholder="Full name" required />
                      )}
                      <Button className="mt-2" onClick={() => toast({ title: authMode === "login" ? "Login successful" : "Account created" })}>
                        {authMode === "login" ? "Login" : "Sign up"}
                      </Button>
                      <button
                        type="button"
                        onClick={() => setAuthMode((m) => (m === "login" ? "signup" : "login"))}
                        className="text-sm text-muted-foreground hover:text-foreground text-left"
                      >
                        {authMode === "login" ? "New here? Create an account" : "Have an account? Log in"}
                      </button>
                    </form>
                  </DialogContent>
                </Dialog>
                <Link to="/opportunities">
                  <Button size="lg" variant="outline" className="px-6">Browse opportunities</Button>
                </Link>
              </div>
              <div className="mt-10 grid max-w-2xl grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div className="rounded-lg border p-4 bg-card">
                  <div className="text-2xl font-bold text-foreground">1,200+</div>
                  Verified internships
                </div>
                <div className="rounded-lg border p-4 bg-card">
                  <div className="text-2xl font-bold text-foreground">300+</div>
                  Recruiter partners
                </div>
                <div className="rounded-lg border p-4 bg-card">
                  <div className="text-2xl font-bold text-foreground">6,500+</div>
                  Active students
                </div>
                <div className="rounded-lg border p-4 bg-card">
                  <div className="text-2xl font-bold text-foreground">92% </div>
                  Placement conversion rate
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-6 -z-10 bg-gradient-to-tr from-primary/25 to-accent/25 blur-3xl rounded-3xl" />
              <div className="rounded-xl border overflow-hidden">
                <img src="https://cdn.builder.io/api/v1/image/assets%2F0797f9828e754a1d8b2f4b0c6fba808b%2F73dd083a93cb4199b772c05b9196ab19?format=webp&width=800" alt="Students collaborating" className="aspect-video w-full object-cover" loading="eager" decoding="async" />
                <div className="border-t p-4 flex items-center justify-between">
                  <div className="font-semibold">Student Dashboard</div>
                  <Link to="/student/dashboard" className="text-sm text-primary hover:underline">Open</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roles & Features */}
      <section className="container py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Clear, role-based navigation</h2>
          <p className="mt-3 text-muted-foreground">Designed for students, mentors, placement staff, and recruiters.</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { role: "Students", desc: "Track applications, interviews, and certificates.", to: "/student/dashboard" },
            { role: "Mentors", desc: "Approve applications and provide feedback.", to: "/mentor/dashboard" },
            { role: "Placement Cell", desc: "Analytics, conversion metrics, and oversight.", to: "/placement/dashboard" },
            { role: "Recruiters", desc: "Post internships and schedule interviews.", to: "/recruiter/dashboard" },
          ].map((r) => (
            <Link key={r.role} to={r.to} className="rounded-xl border p-6 hover:shadow-sm transition-shadow">
              <div className="text-sm text-muted-foreground">{r.role}</div>
              <div className="mt-1 font-semibold">{r.desc}</div>
              <div className="mt-4">
                <Button variant="outline" size="sm">Open</Button>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t">
        <div className="container py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How it works</h2>
            <p className="mt-3 text-muted-foreground">Simple steps to get you hired faster.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Create profile", desc: "Share your skills, education, and preferences." },
              { title: "Get matched", desc: "AI recommends opportunities based on your profile." },
              { title: "Apply & interview", desc: "Track status and prepare with mentor feedback." },
              { title: "Get hired", desc: "Convert internships into jobs with placement support." },
            ].map((s) => (
              <div key={s.title} className="rounded-xl border p-6 bg-card">
                <div className="text-sm text-muted-foreground">{s.title}</div>
                <div className="mt-1 font-semibold">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunity Board */}
      <section className="border-t bg-secondary/50">
        <div className="container py-16">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <h3 className="text-2xl font-bold">Verified Opportunity Board</h3>
              <p className="mt-2 text-muted-foreground">Filter by skills, department, and stipend. All postings are verified by the placement cell or recruiters.</p>
              <div className="mt-6">
                <Link to="/opportunities"><Button>Explore internships</Button></Link>
              </div>
            </div>
            <div className="lg:col-span-2 rounded-xl border bg-card p-4">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border p-3">
                  <div className="text-xs text-muted-foreground">Skill</div>
                  <div className="font-medium">React</div>
                </div>
                <div className="rounded-lg border p-3">
                  <div className="text-xs text-muted-foreground">Department</div>
                  <div className="font-medium">CSE</div>
                </div>
                <div className="rounded-lg border p-3">
                  <div className="text-xs text-muted-foreground">Stipend</div>
                  <div className="font-medium">₹15k - ₹25k</div>
                </div>
              </div>
              <div className="mt-4 grid gap-3">
                {["React Developer Intern • NovaTech", "ML Intern • DataEdge", "DevOps Intern • Cloudify"].map((t) => (
                  <div key={t} className="rounded-lg border p-4 flex items-center justify-between">
                    <div>
                      <div className="font-medium">{t}</div>
                      <div className="text-xs text-muted-foreground">Verified • 3 days ago</div>
                    </div>
                    <Button size="sm" onClick={() => toast({ title: "Applied", description: `${t} application submitted` })}>Apply</Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Intern Bridge */}
      <section>
        <div className="container py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why Intern Bridge?</h2>
            <p className="mt-3 text-muted-foreground">An integrated platform that aligns students, mentors, placement cells, and recruiters.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Verified postings", desc: "Every opportunity is vetted to prevent spam." },
              { title: "Role-based dashboards", desc: "Each stakeholder gets the tools they need." },
              { title: "Analytics & tracking", desc: "Real-time status updates and conversion metrics." },
              { title: "Secure & compliant", desc: "Follows best practices for data privacy." },
              { title: "Modern UI", desc: "Responsive, accessible, and fast by default." },
              { title: "Scalable architecture", desc: "Built to grow with your campus needs." },
            ].map((f) => (
              <div key={f.title} className="rounded-xl border p-6 bg-card">
                <div className="font-semibold">{f.title}</div>
                <div className="mt-1 text-sm text-muted-foreground">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature checklist */}
      <section className="border-t">
        <div className="container py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Platform features</h2>
            <p className="mt-3 text-muted-foreground">All the capabilities you highlighted are included.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Internship Listings",
              "AI-Based Matching",
              "Student Profile & Dashboard",
              "Company Review & Notifications",
              "Secure Records (DB / Blockchain)",
              "Feedback & Ratings",
              "Admin Analytics Dashboard",
              "Multi-Source Integration",
              "Career Guidance / Recommendations",
            ].map((f) => (
              <div key={f} className="flex items-start gap-3 rounded-xl border bg-card p-4">
                <CheckCircle2 className="text-green-500" />
                <div className="font-medium">{f}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_0%,hsl(var(--primary)/0.16)_0%,transparent_60%)]" />
        <div className="container py-16 md:py-20">
          <div className="rounded-2xl border bg-card px-6 py-10 md:px-10 text-center">
            <h3 className="text-2xl font-bold">Ready to bridge talent with opportunity?</h3>
            <p className="mt-2 text-muted-foreground">Create your account and start exploring internships now.</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link to="/signup"><Button className="bg-gradient-to-r from-primary to-accent border-0">Get started</Button></Link>
              <Link to="/opportunities"><Button variant="outline">View opportunities</Button></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
