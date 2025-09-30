import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import BackBar from "@/components/BackBar";

interface Posting { id: string; title: string; applicants: number; status: 'Open'|'Closed'; }
interface Candidate { id: string; name: string; role: string; match: number; skills: string[]; }

const POSTS: Posting[] = [
  { id: 'r1', title: 'Frontend Intern', applicants: 23, status: 'Open' },
  { id: 'r2', title: 'Data Analyst Intern', applicants: 18, status: 'Open' },
  { id: 'r3', title: 'DevOps Intern', applicants: 9, status: 'Closed' },
];
const CANDS: Candidate[] = [
  { id: 'c1', name: 'Aarav R.', role: 'Frontend Intern', match: 92, skills: ['React','TypeScript'] },
  { id: 'c2', name: 'Diya S.', role: 'Data Analyst Intern', match: 81, skills: ['Python','SQL'] },
  { id: 'c3', name: 'Kabir M.', role: 'DevOps Intern', match: 67, skills: ['Docker','CI/CD'] },
];

export default function RecruiterDashboard(){
  const [posts, setPosts] = useState(POSTS);
  const [cands] = useState(CANDS);
  const [schedule, setSchedule] = useState<{id:string; when:string} | null>(null);

  const openCount = useMemo(()=>posts.filter(p=>p.status==='Open').length,[posts]);

  return (
    <div className="relative bg-secondary/30">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_50%_-10%,hsl(var(--primary)/0.06)_0%,transparent_60%)]" />
      <div className="container py-8 md:py-10">
        <BackBar label="Back to previous" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Recruiter Dashboard</h1>
            <p className="text-muted-foreground">Manage postings, review candidates, and schedule interviews.</p>
          </div>
          <Button onClick={()=>toast("New posting flow to be connected")} className="bg-gradient-to-r from-primary to-accent border-0">Post new role</Button>
        </div>

        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          <Stat title="Open roles" value={openCount} />
          <Stat title="Total applicants" value={posts.reduce((s,p)=>s+p.applicants,0)} />
          <Stat title="Avg match" value={`${Math.round(cands.reduce((s,c)=>s+c.match,0)/cands.length)}%`} />
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-xl border bg-card">
            <div className="px-5 py-4 font-semibold">Postings</div>
            <div className="divide-y">
              {posts.map(p => (
                <div key={p.id} className="grid items-center gap-3 px-5 py-3 sm:grid-cols-12">
                  <div className="sm:col-span-6 font-medium">{p.title}</div>
                  <div className="sm:col-span-3"><Badge variant="secondary">{p.applicants} applicants</Badge></div>
                  <div className="sm:col-span-3 flex justify-end">
                    <Button variant="outline" onClick={()=>setPosts(ps=>ps.map(x=>x.id===p.id?{...x,status:x.status==='Open'?'Closed':'Open'}:x))}>{p.status}</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl border bg-card">
            <div className="px-5 py-4 font-semibold">Candidates</div>
            <div className="divide-y">
              {cands.map(c => (
                <div key={c.id} className="grid items-center gap-3 px-5 py-3 sm:grid-cols-12">
                  <div className="sm:col-span-5 min-w-0">
                    <div className="font-medium truncate">{c.name}</div>
                    <div className="text-sm text-muted-foreground truncate">{c.role}</div>
                    <div className="mt-1 flex flex-wrap gap-2">{c.skills.map(s => <span key={s} className="rounded-md bg-secondary px-2 py-0.5 text-xs text-muted-foreground">{s}</span>)}</div>
                  </div>
                  <div className="sm:col-span-2 text-sm">Match <span className="font-medium">{c.match}%</span></div>
                  <div className="sm:col-span-5 flex justify-end">
                    <Dialog open={schedule?.id===c.id} onOpenChange={(o)=>!o && setSchedule(null)}>
                      <DialogTrigger asChild><Button variant="outline">Schedule interview</Button></DialogTrigger>
                      <DialogContent>
                        <DialogHeader><DialogTitle>Schedule interview with {c.name}</DialogTitle></DialogHeader>
                        <form className="grid gap-3" onSubmit={(e)=>{e.preventDefault(); toast.success("Interview scheduled"); setSchedule(null);}}>
                          <Input type="date" required />
                          <Input type="time" required />
                          <Input placeholder="Location/Link" required />
                          <Button type="submit">Schedule</Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              ))}
            </div>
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
