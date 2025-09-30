import { useEffect, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

interface Opportunity {
  id: string;
  title: string;
  company: string;
  department: string;
  skills: string[];
  stipend: number; // per month, INR
  deadline: string; // ISO date
  postedAt: string; // ISO date
  aiScore: number; // 0-1 best-fit score
  verified: boolean;
}

const ALL_SKILLS = [
  "React",
  "TypeScript",
  "Python",
  "SQL",
  "Docker",
  "CI/CD",
  "ML",
  "DataViz",
];

const SEED: Opportunity[] = [
  { id: "1", title: "Frontend Developer Intern", company: "NovaTech", department: "CSE", skills: ["React", "TypeScript"], stipend: 20000, deadline: new Date(Date.now()+10*86400000).toISOString(), postedAt: new Date(Date.now()-2*86400000).toISOString(), aiScore: 0.92, verified: true },
  { id: "2", title: "Data Analyst Intern", company: "DataEdge", department: "IT", skills: ["Python", "SQL"], stipend: 18000, deadline: new Date(Date.now()+6*86400000).toISOString(), postedAt: new Date(Date.now()-4*86400000).toISOString(), aiScore: 0.78, verified: true },
  { id: "3", title: "DevOps Intern", company: "Cloudify", department: "CSE", skills: ["Docker", "CI/CD"], stipend: 22000, deadline: new Date(Date.now()+14*86400000).toISOString(), postedAt: new Date(Date.now()-1*86400000).toISOString(), aiScore: 0.66, verified: true },
  { id: "4", title: "Embedded Systems Intern", company: "CircuLab", department: "ECE", skills: ["C", "Microcontrollers"], stipend: 15000, deadline: new Date(Date.now()+9*86400000).toISOString(), postedAt: new Date(Date.now()-3*86400000).toISOString(), aiScore: 0.71, verified: true },
  { id: "5", title: "VLSI Design Intern", company: "ChipMinds", department: "ECE", skills: ["Verilog", "FPGA"], stipend: 23000, deadline: new Date(Date.now()+21*86400000).toISOString(), postedAt: new Date().toISOString(), aiScore: 0.81, verified: true },
  { id: "6", title: "Power Systems Intern", company: "GridWorks", department: "EEE", skills: ["MATLAB", "PSCAD"], stipend: 17000, deadline: new Date(Date.now()+11*86400000).toISOString(), postedAt: new Date(Date.now()-5*86400000).toISOString(), aiScore: 0.69, verified: true },
  { id: "7", title: "Control Systems Intern", company: "DriveTech", department: "EEE", skills: ["Control Theory", "Simulink"], stipend: 19000, deadline: new Date(Date.now()+18*86400000).toISOString(), postedAt: new Date(Date.now()-6*86400000).toISOString(), aiScore: 0.75, verified: true },
  { id: "8", title: "Mechanical Design Intern", company: "AutoForge", department: "ME", skills: ["SolidWorks", "CAD"], stipend: 16000, deadline: new Date(Date.now()+8*86400000).toISOString(), postedAt: new Date(Date.now()-2*86400000).toISOString(), aiScore: 0.7, verified: true },
  { id: "9", title: "Thermal Analysis Intern", company: "HeatFlow", department: "ME", skills: ["ANSYS", "Thermodynamics"], stipend: 20000, deadline: new Date(Date.now()+15*86400000).toISOString(), postedAt: new Date(Date.now()-7*86400000).toISOString(), aiScore: 0.68, verified: true },
  { id: "10", title: "Structural Engineer Intern", company: "BuildRight", department: "CIVIL", skills: ["STAAD", "AutoCAD"], stipend: 18000, deadline: new Date(Date.now()+12*86400000).toISOString(), postedAt: new Date(Date.now()-1*86400000).toISOString(), aiScore: 0.72, verified: true },
  { id: "11", title: "Site Engineer Intern", company: "UrbanEdge", department: "CIVIL", skills: ["Project Mgmt", "AutoCAD"], stipend: 15000, deadline: new Date(Date.now()+20*86400000).toISOString(), postedAt: new Date(Date.now()-3*86400000).toISOString(), aiScore: 0.64, verified: true },
  { id: "12", title: "Android Developer Intern", company: "AppNest", department: "IT", skills: ["Kotlin", "Firebase"], stipend: 21000, deadline: new Date(Date.now()+17*86400000).toISOString(), postedAt: new Date(Date.now()-8*86400000).toISOString(), aiScore: 0.79, verified: true },
  { id: "13", title: "AI Research Intern", company: "VisionAI", department: "CSE", skills: ["ML", "Python"], stipend: 25000, deadline: new Date(Date.now()+25*86400000).toISOString(), postedAt: new Date(Date.now()-1*86400000).toISOString(), aiScore: 0.9, verified: true },
  { id: "14", title: "Network Engineer Intern", company: "NetSecure", department: "ECE", skills: ["Networking", "Security"], stipend: 20000, deadline: new Date(Date.now()+13*86400000).toISOString(), postedAt: new Date(Date.now()-9*86400000).toISOString(), aiScore: 0.73, verified: true },
  { id: "15", title: "Robotics Intern", company: "RoboWorks", department: "ECE", skills: ["ROS", "C++"], stipend: 22000, deadline: new Date(Date.now()+16*86400000).toISOString(), postedAt: new Date(Date.now()-5*86400000).toISOString(), aiScore: 0.77, verified: true },
  { id: "16", title: "QA Engineer Intern", company: "Testify", department: "IT", skills: ["Cypress", "CI/CD"], stipend: 16000, deadline: new Date(Date.now()+9*86400000).toISOString(), postedAt: new Date(Date.now()-4*86400000).toISOString(), aiScore: 0.7, verified: true },
  { id: "17", title: "Data Viz Intern", company: "Chartly", department: "CSE", skills: ["DataViz", "D3.js"], stipend: 17000, deadline: new Date(Date.now()+7*86400000).toISOString(), postedAt: new Date(Date.now()-3*86400000).toISOString(), aiScore: 0.74, verified: true },
  { id: "18", title: "Signals Intern", company: "WaveLabs", department: "ECE", skills: ["DSP", "MATLAB"], stipend: 18000, deadline: new Date(Date.now()+11*86400000).toISOString(), postedAt: new Date(Date.now()-2*86400000).toISOString(), aiScore: 0.69, verified: true },
  { id: "19", title: "Power Electronics Intern", company: "ElectraCore", department: "EEE", skills: ["Converters", "Simulink"], stipend: 20000, deadline: new Date(Date.now()+19*86400000).toISOString(), postedAt: new Date(Date.now()-6*86400000).toISOString(), aiScore: 0.76, verified: true },
  { id: "20", title: "Database Intern", company: "DataKeep", department: "IT", skills: ["SQL", "DBA"], stipend: 15000, deadline: new Date(Date.now()+5*86400000).toISOString(), postedAt: new Date(Date.now()-10*86400000).toISOString(), aiScore: 0.67, verified: true },
  { id: "21", title: "Cloud Intern", company: "SkyHost", department: "CSE", skills: ["Docker", "CI/CD"], stipend: 22000, deadline: new Date(Date.now()+22*86400000).toISOString(), postedAt: new Date(Date.now()-7*86400000).toISOString(), aiScore: 0.82, verified: true },
  { id: "22", title: "ML Ops Intern", company: "ModelRun", department: "CSE", skills: ["ML", "Docker"], stipend: 24000, deadline: new Date(Date.now()+18*86400000).toISOString(), postedAt: new Date(Date.now()-2*86400000).toISOString(), aiScore: 0.86, verified: true },
  { id: "23", title: "UI Engineer Intern", company: "DesignHub", department: "IT", skills: ["React", "Design Systems"], stipend: 20000, deadline: new Date(Date.now()+9*86400000).toISOString(), postedAt: new Date(Date.now()-5*86400000).toISOString(), aiScore: 0.8, verified: true },
  { id: "24", title: "Civil Planning Intern", company: "PlanGrid", department: "CIVIL", skills: ["AutoCAD", "Project Mgmt"], stipend: 16000, deadline: new Date(Date.now()+14*86400000).toISOString(), postedAt: new Date(Date.now()-1*86400000).toISOString(), aiScore: 0.7, verified: true },
  { id: "25", title: "Manufacturing Intern", company: "ProdLine", department: "ME", skills: ["Lean", "CAD"], stipend: 17000, deadline: new Date(Date.now()+6*86400000).toISOString(), postedAt: new Date(Date.now()-3*86400000).toISOString(), aiScore: 0.71, verified: true },
];

export default function OpportunitiesBoard() {
  const [tab, setTab] = useState("discover");
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState<string | undefined>(undefined);
  const [skills, setSkills] = useState<string[]>([]);
  const [stipend, setStipend] = useState<[number, number]>([0, 30000]);
  const [sort, setSort] = useState<"latest" | "deadline" | "stipend-desc" | "relevance">("relevance");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [items, setItems] = useState<Opportunity[]>(SEED);
  const [bestFitOnly, setBestFitOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [saved, setSaved] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("ib.saved") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("ib.saved", JSON.stringify(saved));
  }, [saved]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = items.filter((o) => {
      const matchesQ = !q ||
        o.title.toLowerCase().includes(q) ||
        o.company.toLowerCase().includes(q) ||
        o.skills.some((s) => s.toLowerCase().includes(q));
      const matchesDept = !department || o.department === department;
      const matchesSkills = skills.length === 0 || skills.every((s) => o.skills.includes(s));
      const matchesStipend = o.stipend >= stipend[0] && o.stipend <= stipend[1];
      const matchesVerified = !verifiedOnly || o.verified;
      const matchesBestFit = !bestFitOnly || o.aiScore >= 0.85;
      return matchesQ && matchesDept && matchesSkills && matchesStipend && matchesVerified && matchesBestFit;
    });

    list = list.sort((a, b) => {
      let res = 0;
      if (sort === "latest") res = +new Date(b.postedAt) - +new Date(a.postedAt);
      else if (sort === "deadline") res = +new Date(a.deadline) - +new Date(b.deadline);
      else if (sort === "stipend-desc") res = b.stipend - a.stipend;
      else res = b.aiScore - a.aiScore; // relevance
      return sortDir === "asc" ? -res : res;
    });

    return list;
  }, [items, query, department, skills, stipend, sort, sortDir, verifiedOnly, bestFitOnly]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageClamped = Math.min(page, totalPages);
  const paginated = filtered.slice((pageClamped - 1) * pageSize, pageClamped * pageSize);

  const toggleSkill = (s: string, checked: boolean | "indeterminate") => {
    setSkills((prev) => (checked ? [...prev, s] : prev.filter((x) => x !== s)));
    setPage(1);
  };

  const apply = (op: Opportunity) => {
    toast.success(`Applied to ${op.title} @ ${op.company}`, {
      description: op.aiScore > 0.85 ? "Great match (AI) – mentor approval requested" : "Application submitted",
    });
  };

  const save = (id: string) => {
    setSaved((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    toast("Saved list updated");
  };

  const postNew = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const newItem: Opportunity = {
      id: String(Date.now()),
      title: String(data.get("title") || ""),
      company: String(data.get("company") || ""),
      department: String(data.get("department") || "CSE"),
      skills: String(data.get("skills") || "").split(",").map((s) => s.trim()).filter(Boolean),
      stipend: Number(data.get("stipend") || 0),
      deadline: new Date(String(data.get("deadline") || new Date())).toISOString(),
      postedAt: new Date().toISOString(),
      aiScore: 0.5,
      verified: true,
    };
    setItems((prev) => [newItem, ...prev]);
    toast("Opportunity posted", { description: `${newItem.title} @ ${newItem.company}` });
    (e.target as HTMLFormElement).reset();
  };

  const remove = (id: string) => {
    setItems((prev) => prev.filter((x) => x.id !== id));
    toast("Removed opportunity");
  };

  const update = (id: string, patch: Partial<Opportunity>) => {
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, ...patch } : x)));
    toast("Updated opportunity");
  };

  return (
    <div className="container py-8 md:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Opportunities</h1>
          <p className="text-muted-foreground">Browse and apply to verified internships. Use search, filters, and sorting to find your best fit.</p>
        </div>
        <Tabs value={tab} onValueChange={(v) => { setTab(v); }} className="w-full md:w-auto">
          <TabsList>
            <TabsTrigger value="discover">Discover</TabsTrigger>
            <TabsTrigger value="recruiter">Recruiter tools</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {tab === "discover" ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Filters */}
          <aside className="lg:col-span-3 rounded-xl border bg-card p-5 h-fit">
            <div className="font-semibold">Search & filters</div>
            <div className="mt-3">
              <Input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search by role, company, or skill" />
            </div>

            <div className="mt-5 grid gap-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="fit">Best fit (AI)</Label>
                <Switch id="fit" checked={bestFitOnly} onCheckedChange={(v) => { setBestFitOnly(Boolean(v)); setPage(1); }} />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="ver">Verified only</Label>
                <Switch id="ver" checked={verifiedOnly} onCheckedChange={(v) => { setVerifiedOnly(Boolean(v)); setPage(1); }} />
              </div>

              <div>
                <Label htmlFor="dept">Department</Label>
                <Select onValueChange={(v) => { setDepartment(v === "all" ? undefined : v); setPage(1); }}>
                  <SelectTrigger id="dept" className="mt-1">
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="CSE">CSE</SelectItem>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="ECE">ECE</SelectItem>
                    <SelectItem value="EEE">EEE</SelectItem>
                    <SelectItem value="ME">ME</SelectItem>
                    <SelectItem value="CIVIL">CIVIL</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Skills</Label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {ALL_SKILLS.map((s) => (
                    <label key={s} className="flex items-center gap-2 rounded-md border px-2 py-1.5 text-sm">
                      <Checkbox checked={skills.includes(s)} onCheckedChange={(c) => toggleSkill(s, c)} />
                      <span>{s}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <Label>Stipend range (₹)</Label>
                <div className="mt-2">
                  <Slider value={stipend} step={1000} min={0} max={50000} onValueChange={(v) => { setStipend([v[0], v[1]] as [number, number]); setPage(1); }} />
                  <div className="mt-2 text-sm text-muted-foreground">₹{stipend[0].toLocaleString()} – ₹{stipend[1].toLocaleString()}</div>
                </div>
              </div>

              <Button variant="outline" onClick={() => { setQuery(""); setDepartment(undefined); setSkills([]); setStipend([0, 30000]); setBestFitOnly(false); setVerifiedOnly(false); setPage(1); }}>Reset filters</Button>
            </div>
          </aside>

          {/* Results */}
          <section className="lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm text-muted-foreground">{filtered.length} results</div>
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline">Sort: {sort === "relevance" ? "Relevance" : sort === "deadline" ? "Deadline" : sort === "latest" ? "Latest" : "Stipend (high→low)"}</Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => setSort("relevance")}>Relevance</DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setSort("latest")}>Latest</DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setSort("deadline")}>Deadline</DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setSort("stipend-desc")}>Stipend (high→low)</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button variant="outline" onClick={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}>Dir: {sortDir}</Button>
                <Select onValueChange={(v) => { setPageSize(Number(v)); setPage(1); }}>
                  <SelectTrigger className="w-[120px]"><SelectValue placeholder={`${pageSize}/page`} /></SelectTrigger>
                  <SelectContent>
                    {[5, 10, 20].map((n) => (
                      <SelectItem key={n} value={String(n)}>{n}/page</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-4 grid gap-3">
              {paginated.map((op) => (
                <article key={op.id} className="rounded-xl border bg-card p-4 sm:p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold truncate">{op.title}</h3>
                      {op.aiScore > 0.85 && (
                        <Badge className="bg-gradient-to-r from-primary to-accent border-0">Best fit (AI)</Badge>
                      )}
                      {op.verified && (
                        <Badge variant="secondary">Verified</Badge>
                      )}
                      {saved.includes(op.id) && (
                        <Badge variant="outline">Saved</Badge>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">{op.company} • Dept: {op.department}</div>
                    <div className="mt-1 flex flex-wrap gap-2">
                      {op.skills.map((s) => (
                        <span key={s} className="rounded-md bg-secondary px-2 py-0.5 text-xs text-muted-foreground">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 sm:gap-8">
                    <div className="text-right">
                      <div className="text-sm">Stipend</div>
                      <div className="font-medium">₹{op.stipend.toLocaleString()}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm">Deadline</div>
                      <div className="font-medium">{new Date(op.deadline).toLocaleDateString()}</div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={() => save(op.id)}>{saved.includes(op.id) ? "Unsave" : "Save"}</Button>
                      <Button onClick={() => apply(op)}>Apply</Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="text-sm text-muted-foreground">Page {pageClamped} of {totalPages}</div>
              <div className="flex gap-2">
                <Button variant="outline" disabled={pageClamped <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Prev</Button>
                <Button variant="outline" disabled={pageClamped >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>Next</Button>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <section className="lg:col-span-8 rounded-xl border bg-card p-5">
            <div className="flex items-center justify-between">
              <div className="font-semibold">Post a new opportunity</div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">Quick form</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Post opportunity</DialogTitle>
                    <DialogDescription>Fill details and submit to publish to the board.</DialogDescription>
                  </DialogHeader>
                  <form className="grid gap-3" onSubmit={postNew}>
                    <Input name="title" placeholder="Title" required />
                    <Input name="company" placeholder="Company" required />
                    <Select name="department">
                      <SelectTrigger>
                        <SelectValue placeholder="Department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="CSE">CSE</SelectItem>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="ECE">ECE</SelectItem>
                    <SelectItem value="EEE">EEE</SelectItem>
                    <SelectItem value="ME">ME</SelectItem>
                    <SelectItem value="CIVIL">CIVIL</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input name="skills" placeholder="Skills (comma separated)" />
                    <div className="grid grid-cols-2 gap-3">
                      <Input name="stipend" type="number" min={0} placeholder="Stipend (₹/month)" />
                      <Input name="deadline" type="date" />
                    </div>
                    <Textarea name="description" placeholder="Description (optional)" />
                    <Button type="submit">Publish</Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">Alternatively, use the quick form to add opportunities. Verified postings appear instantly.</p>
          </section>

          <section className="lg:col-span-4 rounded-xl border bg-card p-5">
            <div className="font-semibold">Manage postings</div>
            <div className="mt-3 grid gap-3">
              {items.slice(0, 50).map((op) => (
                <ManageCard key={op.id} op={op} onRemove={() => remove(op.id)} onUpdate={(patch) => update(op.id, patch)} />
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

function ManageCard({ op, onRemove, onUpdate }: { op: Opportunity; onRemove: () => void; onUpdate: (patch: Partial<Opportunity>) => void }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(op.title);
  const [stipend, setStipend] = useState(op.stipend);
  const [deadline, setDeadline] = useState(op.deadline.slice(0, 10));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({ title, stipend, deadline: new Date(deadline).toISOString() });
    setOpen(false);
  };

  return (
    <div className="rounded-lg border p-3 flex items-center justify-between">
      <div className="min-w-0">
        <div className="font-medium truncate">{op.title}</div>
        <div className="text-xs text-muted-foreground truncate">{op.company} • ���{op.stipend.toLocaleString()}</div>
      </div>
      <div className="flex items-center gap-2">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" variant="outline">Edit</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit posting</DialogTitle>
            </DialogHeader>
            <form className="grid gap-3" onSubmit={submit}>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} />
              <Input value={stipend} onChange={(e) => setStipend(Number(e.target.value))} type="number" min={0} />
              <Input value={deadline} onChange={(e) => setDeadline(e.target.value)} type="date" />
              <Button type="submit">Save</Button>
            </form>
          </DialogContent>
        </Dialog>
        <Button size="sm" variant="destructive" onClick={onRemove}>Remove</Button>
      </div>
    </div>
  );
}
