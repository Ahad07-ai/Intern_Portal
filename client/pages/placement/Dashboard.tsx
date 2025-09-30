import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import BackBar from "@/components/BackBar";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface Posting { id: string; title: string; company: string; open: boolean; applications: number; verified: boolean; }

const SEED: Posting[] = [
  { id: "p1", title: "Frontend Intern", company: "NovaTech", open: true, applications: 34, verified: true },
  { id: "p2", title: "Data Analyst Intern", company: "DataEdge", open: true, applications: 28, verified: true },
  { id: "p3", title: "DevOps Intern", company: "Cloudify", open: false, applications: 12, verified: true },
];

const BY_DEPT = [
  { dept: "CSE", apps: 120 },
  { dept: "IT", apps: 75 },
  { dept: "ECE", apps: 48 },
  { dept: "EEE", apps: 36 },
];
const CONV = [
  { month: "Jan", rate: 42 },
  { month: "Feb", rate: 45 },
  { month: "Mar", rate: 47 },
  { month: "Apr", rate: 51 },
  { month: "May", rate: 55 },
];

export default function PlacementDashboard(){
  const [posts, setPosts] = useState(SEED);

  const stats = useMemo(()=>({
    openings: posts.filter(p=>p.open).length,
    applications: posts.reduce((s,p)=>s+p.applications,0),
    interviews: Math.round(posts.reduce((s,p)=>s+p.applications,0)*0.35),
    conversion: 54,
  }),[posts]);

  const toggle = (id: string, key: keyof Posting) => {
    setPosts(ps => ps.map(p => p.id===id ? { ...p, [key]: !(p as any)[key] } : p));
  };

  return (
    <div className="relative bg-secondary/30">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_50%_-10%,hsl(var(--primary)/0.06)_0%,transparent_60%)]" />
      <div className="container py-8 md:py-10">
        <BackBar label="Back to previous" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Placement Cell Dashboard</h1>
            <p className="text-muted-foreground">Overview, manage postings, and analyze applications.</p>
          </div>
        </div>

        <section className="mt-6 grid gap-4 sm:grid-cols-4">
          <Stat title="Openings" value={stats.openings} />
          <Stat title="Applications" value={stats.applications} />
          <Stat title="Interviews scheduled" value={stats.interviews} />
          <Stat title="Conversion" value={`${stats.conversion}%`} />
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-xl border bg-card p-5">
            <div className="font-semibold">Opportunities management</div>
            <div className="mt-3 divide-y rounded-md border">
              {posts.map(p => (
                <div key={p.id} className="grid items-center gap-3 px-4 py-3 sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    <div className="font-medium">{p.title}</div>
                    <div className="text-sm text-muted-foreground">{p.company}</div>
                  </div>
                  <div className="sm:col-span-3 flex items-center gap-2">
                    <Checkbox checked={p.open} onCheckedChange={()=>toggle(p.id,'open')} />
                    <span className="text-sm">Open</span>
                  </div>
                  <div className="sm:col-span-2"><Badge variant="secondary">{p.applications} apps</Badge></div>
                  <div className="sm:col-span-2 flex justify-end"><Button variant="outline" onClick={()=>toast("Verified status toggled")}>{p.verified? 'Unverify':'Verify'}</Button></div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 grid gap-6">
            <div className="rounded-xl border bg-card p-5">
              <div className="font-semibold">Applications by department</div>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={BY_DEPT} margin={{left:0,right:0,top:10,bottom:0}}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                    <XAxis dataKey="dept" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="apps" fill="hsl(var(--primary))" radius={[6,6,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="rounded-xl border bg-card p-5">
              <div className="font-semibold">Placement conversion</div>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={CONV} margin={{left:0,right:0,top:10,bottom:0}}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                    <XAxis dataKey="month" />
                    <YAxis unit="%" />
                    <Tooltip />
                    <Line type="monotone" dataKey="rate" stroke="hsl(var(--accent))" strokeWidth={3} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-xl border bg-card p-5">
          <div className="font-semibold">Certificate generation</div>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {['Aarav R.','Diya S.','Kabir M.'].map(name => (
              <div key={name} className="flex items-center justify-between rounded-lg border p-3">
                <div className="font-medium">{name}</div>
                <Button size="sm" onClick={()=>toast.success("Certificate generated", { description: `${name} • Internship Completion` })}>Generate</Button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function Stat({ title, value }: { title: string; value: string | number }){
  return (
    <div className="rounded-xl border bg-card p-5">
      <div className="text-sm text-muted-foreground">{title}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
    </div>
  );
}
