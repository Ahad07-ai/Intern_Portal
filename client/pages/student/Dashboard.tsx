import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import BackBar from "@/components/BackBar";

export default function StudentDashboard() {
  const [profilePct, setProfilePct] = useState(78);
  const [resumeName, setResumeName] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [cgpa, setCgpa] = useState(8.3);
  const [skills, setSkills] = useState(["React", "TS", "SQL"]);

  const [applications, setApplications] = useState([
    { role: "React Intern", company: "NovaTech", status: "Under Review", applied: "2d ago" },
    { role: "Data Analyst", company: "DataEdge", status: "Interview", applied: "5d ago" },
    { role: "DevOps Intern", company: "Cloudify", status: "Rejected", applied: "1w ago" },
  ]);

  const recommendations = [
    { company: "NovaTech", title: "Frontend Developer Intern", tags: ["React", "TypeScript"], stipend: "₹20k" },
    { company: "DataEdge", title: "Data Analyst Intern", tags: ["SQL", "Python"], stipend: "₹18k" },
    { company: "Cloudify", title: "DevOps Intern", tags: ["Docker", "CI/CD"], stipend: "₹22k" },
  ];
  const interviews = [
    { when: "Fri 10:30 AM", where: "Zoom", role: "React Intern • NovaTech" },
    { when: "Tue 2:00 PM", where: "On-site", role: "Data Analyst • DataEdge" },
  ];
  const certificates = [
    { name: "Web Dev Bootcamp", issuer: "SkillBoost" },
    { name: "SQL Fundamentals", issuer: "DataCamp" },
  ];

  const onUpload = () => fileRef.current?.click();
  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setResumeName(f.name);
      localStorage.setItem("ib.resume", f.name);
      toast.success("Resume uploaded", { description: f.name });
      setProfilePct((p) => Math.min(100, p + 4));
    }
  };

  const updateDetails = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const newCgpa = Number(form.get("cgpa") || cgpa);
    const newSkills = String(form.get("skills") || skills.join(", "))
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    setCgpa(newCgpa);
    setSkills(newSkills);
    toast("Details updated");
  };

  const apply = (r: { company: string; title: string }) => {
    setApplications((apps) => [
      { role: r.title, company: r.company, status: "Under Review", applied: "just now" },
      ...apps,
    ]);
    toast.success("Application submitted", { description: `${r.title} • ${r.company}` });
  };

  const downloadCert = (name: string) => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200; canvas.height = 800;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0,0,1200,800);
    ctx.strokeStyle = "#6366F1"; ctx.lineWidth = 12; ctx.strokeRect(20,20,1160,760);
    ctx.fillStyle = "#111827"; ctx.font = "bold 48px Inter, Arial";
    ctx.fillText("Intern Bridge Certificate", 300, 180);
    ctx.font = "24px Inter, Arial"; ctx.fillStyle = "#374151";
    ctx.fillText("This is to certify that", 450, 260);
    ctx.font = "bold 42px Inter, Arial"; ctx.fillStyle = "#111827";
    ctx.fillText(name, 480, 330);
    ctx.font = "24px Inter, Arial"; ctx.fillStyle = "#374151";
    ctx.fillText("has successfully completed the internship.", 370, 390);
    ctx.font = "20px Inter, Arial"; ctx.fillStyle = "#374151";
    const date = new Date().toLocaleDateString();
    ctx.fillText(`Date: ${date}` , 520, 460);
    ctx.fillStyle = "#111827"; ctx.font = "italic 24px Inter, Arial"; ctx.fillText("Placement Cell", 520, 560);
    const link = document.createElement("a");
    link.download = `${name.replace(/\s+/g,"_")}_certificate.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    toast.success("Certificate downloaded");
  };

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_50%_-10%,hsl(var(--primary)/0.06)_0%,transparent_60%)]" />
      <div className="container py-8 md:py-10">
        <BackBar label="Back to previous" />
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Student Dashboard</h1>
              <p className="text-muted-foreground">Overview of your profile, applications, and interviews.</p>
            </div>
            <div className="inline-flex gap-2">
              <Link to="/opportunities"><Button className="bg-gradient-to-r from-primary to-accent border-0">Find internships</Button></Link>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <section className="rounded-xl border bg-card p-5 lg:col-span-1">
              <div className="font-semibold">Profile completeness</div>
              <div className="mt-3">
                <Progress value={profilePct} />
                <div className="mt-2 text-sm text-muted-foreground">{profilePct}% complete</div>
              </div>
              <div className="mt-4 grid gap-2 text-sm">
                <div className="flex items-center justify-between"><span>Resume</span><span className="text-muted-foreground">{resumeName ? resumeName : "Not uploaded"}</span></div>
                <div className="flex items-center justify-between"><span>Skills</span><span className="text-muted-foreground">{skills.join(", ")}</span></div>
                <div className="flex items-center justify-between"><span>CGPA</span><span className="text-muted-foreground">{cgpa}</span></div>
              </div>
              <div className="mt-5 flex gap-2">
                <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={onFile} />
                <Button variant="outline" onClick={onUpload}>Upload resume</Button>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>Update details</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader><DialogTitle>Update details</DialogTitle></DialogHeader>
                    <form className="grid gap-3" onSubmit={updateDetails}>
                      <Input name="cgpa" type="number" step="0.1" min={0} max={10} defaultValue={cgpa} />
                      <Textarea name="skills" defaultValue={skills.join(", ")} placeholder="Skills (comma separated)" />
                      <Button type="submit">Save</Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </section>

            <section className="rounded-xl border bg-card p-5 lg:col-span-2">
              <div className="flex items-center justify-between gap-2">
                <div className="font-semibold">Recommended internships <span className="ml-2 rounded-full bg-secondary px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">AI powered</span></div>
                <Link to="/opportunities"><Button variant="outline" size="sm">See all</Button></Link>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {recommendations.map((r) => (
                  <div key={r.title} className="rounded-lg border p-4">
                    <div className="text-xs text-muted-foreground">{r.company}</div>
                    <div className="mt-1 font-medium">{r.title}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{r.tags.join(" • ")}</div>
                    <div className="mt-2 text-sm">Stipend: {r.stipend}</div>
                    <div className="mt-3"><Button size="sm" onClick={()=>apply(r)}>One-click apply</Button></div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <section className="rounded-xl border bg-card p-5 lg:col-span-2">
              <div className="font-semibold">Applications</div>
              <div className="mt-3 divide-y rounded-md border">
                {applications.map((a) => (
                  <div key={a.role + a.company} className="grid grid-cols-2 md:grid-cols-4 items-center gap-3 px-4 py-3">
                    <div className="font-medium">{a.role}</div>
                    <div className="text-sm text-muted-foreground">{a.company}</div>
                    <div className="text-xs">
                      <span className={
                        "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] " +
                        (a.status === "Interview" ? "bg-accent text-accent-foreground" : a.status === "Under Review" ? "bg-secondary" : "bg-destructive text-destructive-foreground")
                      }>{a.status}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">{a.applied}</div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border bg-card p-5 lg:col-span-1">
              <div className="font-semibold">Interview schedule</div>
              <div className="mt-3 grid gap-3">
                {interviews.map((i) => (
                  <div key={i.role + i.when} className="rounded-lg border p-3">
                    <div className="text-sm font-medium">{i.role}</div>
                    <div className="text-xs text-muted-foreground">{i.when} • {i.where}</div>
                    <div className="mt-2"><Button size="sm" variant="outline" onClick={()=>{
                      const title = i.role;
                      const start = new Date();
                      const pad=(n:number)=>String(n).padStart(2,'0');
                      const dt=(d:Date)=>`${d.getUTCFullYear()}${pad(d.getUTCMonth()+1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
                      const now = new Date();
                      const end = new Date(now.getTime()+60*60*1000);
                      const ics = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Intern Bridge//EN\nBEGIN:VEVENT\nUID:${Date.now()}@internbridge\nDTSTAMP:${dt(now)}\nDTSTART:${dt(start)}\nDTEND:${dt(end)}\nSUMMARY:${title}\nLOCATION:${i.where}\nDESCRIPTION:${title} - Scheduled via Intern Bridge\nEND:VEVENT\nEND:VCALENDAR`;
                      const blob = new Blob([ics],{type:'text/calendar'});
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url; a.download = `${title.replace(/\s+/g,'_')}.ics`;
                      a.click(); URL.revokeObjectURL(url);
                      toast.success('Added to calendar');
                    }}>Add to calendar</Button></div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <div className="font-semibold">Certificates</div>
                <div className="mt-3 grid gap-2">
                  {certificates.map((c) => (
                    <div key={c.name} className="flex items-center justify-between rounded-lg border p-3">
                      <div>
                        <div className="text-sm font-medium">{c.name}</div>
                        <div className="text-xs text-muted-foreground">{c.issuer}</div>
                      </div>
                      <Button size="sm" variant="outline" onClick={()=>downloadCert(c.name)}>Download</Button>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
