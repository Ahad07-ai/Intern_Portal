import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Note { id: string; type: 'Approvals'|'Interviews'|'Deadlines'|'System'; title: string; time: string; read: boolean; }

const SEED: Note[] = [
  { id: 'n1', type: 'Approvals', title: 'Mentor approved your application (NovaTech)', time: '5m ago', read: false },
  { id: 'n2', type: 'Interviews', title: 'Interview scheduled: Fri 10:30 AM', time: '1h ago', read: false },
  { id: 'n3', type: 'Deadlines', title: 'Data Analyst application closes soon', time: 'Yesterday', read: true },
  { id: 'n4', type: 'System', title: 'Welcome to Intern Bridge!', time: '2d ago', read: true },
];

export default function NotificationsCenter(){
  const [tab, setTab] = useState<'All'|'Approvals'|'Interviews'|'Deadlines'|'System'>('All');
  const [items, setItems] = useState(SEED);

  const list = useMemo(()=> items.filter(i => tab==='All' || i.type===tab), [items, tab]);
  const markRead = (id: string, read=true) => setItems(prev => prev.map(i => i.id===id ? { ...i, read } : i));

  return (
    <div className="container py-8 md:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground">Real-time alerts with filters and mark-read.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={()=>setItems(prev=>prev.map(i=>({...i, read:true })))}>Mark all read</Button>
          <Button onClick={()=>setItems(prev=>prev.map(i=>({...i, read:false})))}>Mark all unread</Button>
        </div>
      </div>

      <div className="mt-6">
        <Tabs value={tab} onValueChange={(v)=>setTab(v as any)}>
          <TabsList className="flex flex-wrap gap-2">
            {(['All','Approvals','Interviews','Deadlines','System'] as const).map(t => (
              <TabsTrigger key={t} value={t} className="capitalize">{t}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="mt-4 grid gap-2">
        {list.map(n => (
          <div key={n.id} className={`flex items-center justify-between rounded-lg border p-3 ${n.read ? 'opacity-70' : ''}`}>
            <div>
              <div className="font-medium">{n.title}</div>
              <div className="text-xs text-muted-foreground">{n.time}</div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={n.type==='Interviews' ? 'default' : 'secondary'}>{n.type}</Badge>
              {n.read ? (
                <Button size="sm" variant="outline" onClick={()=>markRead(n.id,false)}>Mark unread</Button>
              ) : (
                <Button size="sm" onClick={()=>markRead(n.id,true)}>Mark read</Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
