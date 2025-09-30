import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import BackBar from "@/components/BackBar";

interface ApprovalItem {
  id: string;
  student: string;
  role: string;
  company: string;
  submitted: string; // ISO
  fit: number; // 0-1
}

const PENDING: ApprovalItem[] = [
  { id: "a1", student: "Aarav R.", role: "Frontend Intern", company: "NovaTech", submitted: new Date().toISOString(), fit: 0.91 },
  { id: "a2", student: "Diya S.", role: "Data Analyst", company: "DataEdge", submitted: new Date(Date.now()-86400000).toISOString(), fit: 0.72 },
  { id: "a3", student: "Kabir M.", role: "DevOps Intern", company: "Cloudify", submitted: new Date(Date.now()-2*86400000).toISOString(), fit: 0.66 },
];

export default function MentorDashboard() {
  const [rows, setRows] = useState(PENDING);
  const [feedback, setFeedback] = useState<Record<string,string>>({});

  const stats = useMemo(() => {
    const pending = rows.length;
    const highFit = rows.filter(r => r.fit >= 0.85).length;
    const avgFit = rows.reduce((s,r)=>s+r.fit,0) / (rows.length || 1);
    return { pending, highFit, avgFit };
  }, [rows]);

  const approve = (id: string) => {
    setRows((r) => r.filter((x) => x.id !== id));
    toast.success("Application approved",{ description: "Student notified and placement cell updated"});
  };
  const reject = (id: string) => {
    setRows((r) => r.filter((x) => x.id !== id));
    toast("Application rejected");
  };

  return (
    <div className="relative bg-secondary/30">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_50%_-10%,hsl(var(--accent)/0.06)_0%,transparent_60%)]" />
      <div className="container py-8 md:py-10">
        <BackBar label="Back to previous" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Mentor Dashboard</h1>
            <p className="text-muted-foreground">Review approvals, send feedback, and track outcomes.</p>
          </div>
        </div>

        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          <StatCard title="Pending approvals" value={stats.pending} />
          <StatCard title="High-fit candidates" value={stats.highFit} hint="AI ≥ 0.85" />
          <StatCard title="Avg fit score" value={(stats.avgFit*100).toFixed(0)+"%"} />
        </section>

        <section className="mt-8 rounded-xl border bg-card">
          <div className="px-5 py-4 font-semibold">Pending approvals</div>
          <div className="divide-y">
            {rows.map((r)=> (
              <div key={r.id} className="grid gap-3 items-center px-5 py-4 sm:grid-cols-12">
                <div className="sm:col-span-3 font-medium truncate">{r.student}</div>
                <div className="sm:col-span-3 truncate">{r.role} • {r.company}</div>
                <div className="sm:col-span-3 flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">AI match</span>
                  <div className="w-32"><Progress value={r.fit*100} /></div>
                  <Badge variant={r.fit>=0.85?"default":"secondary"}>{(r.fit*100).toFixed(0)}%</Badge>
                </div>
                <div className="sm:col-span-3 flex gap-2 justify-end">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline">Feedback</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Submit feedback for {r.student}</DialogTitle></DialogHeader>
                      <Textarea value={feedback[r.id]||""} onChange={(e)=>setFeedback({...feedback,[r.id]:e.target.value})} placeholder="Share strengths, areas to improve, interview pointers..." />
                      <div className="flex justify-end"><Button onClick={()=>toast.success("Feedback sent")}>Send</Button></div>
                    </DialogContent>
                  </Dialog>
                  <Button variant="destructive" onClick={()=>reject(r.id)}>Reject</Button>
                  <Button onClick={()=>approve(r.id)}>Approve</Button>
                </div>
              </div>
            ))}
            {rows.length===0 && (
              <div className="px-5 py-10 text-center text-sm text-muted-foreground">No pending approvals.</div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({ title, value, hint }: { title: string; value: number|string; hint?: string }){
  return (
    <div className="rounded-xl border bg-card p-5">
      <div className="text-sm text-muted-foreground">{title}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
      {hint && <div className="text-xs text-muted-foreground">{hint}</div>}
    </div>
  );
}
