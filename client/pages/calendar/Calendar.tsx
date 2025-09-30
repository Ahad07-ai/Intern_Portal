import { useMemo, useState } from "react";
import { DayPicker } from "react-day-picker";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface EventItem { id: string; date: Date; title: string; type: 'Interview'|'Deadline'|'Meeting'; }

const SEED: EventItem[] = [
  { id: 'e1', date: new Date(), title: 'React Intern Interview • NovaTech', type: 'Interview' },
  { id: 'e2', date: new Date(new Date().setDate(new Date().getDate()+2)), title: 'Data Analyst Deadline', type: 'Deadline' },
  { id: 'e3', date: new Date(new Date().setDate(new Date().getDate()+5)), title: 'Placement Review', type: 'Meeting' },
];

export default function CalendarPage(){
  const [selected, setSelected] = useState<Date | undefined>(new Date());
  const [events] = useState(SEED);

  const eventsByDay = useMemo(()=>{
    const map = new Map<string, EventItem[]>();
    for(const e of events){
      const k = e.date.toDateString();
      map.set(k, [...(map.get(k)||[]), e]);
    }
    return map;
  },[events]);

  const list = eventsByDay.get(selected?.toDateString() || '') || [];

  return (
    <div className="container py-8 md:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Calendar</h1>
          <p className="text-muted-foreground">Unified schedule with color‑coded events. Sync with Google Calendar.</p>
        </div>
        <Button onClick={()=>toast("Connect via Zapier for Google Calendar sync")}>Sync Google Calendar</Button>
      </div>

      <section className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-xl border bg-card p-5">
          <DayPicker mode="single" selected={selected} onSelect={setSelected} className="rdp-root" modifiersStyles={{ selected: { background: "hsl(var(--primary))", color: 'white' } }} />
          <div className="mt-3 flex gap-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-primary inline-block" /> Interview</span>
            <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-accent inline-block" /> Deadline</span>
            <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-secondary inline-block" /> Meeting</span>
          </div>
        </div>
        <div className="lg:col-span-6 rounded-xl border bg-card p-5">
          <div className="font-semibold">Events on {selected?.toLocaleDateString()}</div>
          <div className="mt-3 grid gap-2">
            {list.length===0 && <div className="text-sm text-muted-foreground">No events.</div>}
            {list.map(e => (
              <div key={e.id} className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <div className="font-medium">{e.title}</div>
                  <div className="text-xs text-muted-foreground">{e.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                </div>
                <Badge variant={e.type==='Interview'? 'default':'secondary'}>{e.type}</Badge>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
