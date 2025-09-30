import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

function routeForRole(role: string) {
  switch (role) {
    case "student":
      return "/student/dashboard";
    case "mentor":
      return "/mentor/dashboard";
    case "placement":
      return "/placement/dashboard";
    case "recruiter":
      return "/recruiter/dashboard";
    default:
      return "/";
  }
}

export default function SignupPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState<string>("student");

  return (
    <div className="container py-12">
      <div className="mx-auto grid max-w-lg gap-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border bg-secondary px-3 py-1 text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            Create your account
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight">Join Intern Bridge</h1>
          <p className="mt-2 text-muted-foreground">Set up your profile and get matched with the right opportunities.</p>
        </div>

        <form
          className="grid gap-4 rounded-xl border bg-card p-6"
          onSubmit={(e) => {
            e.preventDefault();
            toast({ title: "Account created", description: "Redirecting to your dashboard..." });
            navigate(routeForRole(role));
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" name="name" placeholder="Your name" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="you@example.com" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" placeholder="Create a strong password" required />
          </div>
          <div className="grid gap-2">
            <Label>Role</Label>
            <Select defaultValue={role} onValueChange={setRole}>
              <SelectTrigger>
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="student">Student</SelectItem>
                <SelectItem value="mentor">Mentor</SelectItem>
                <SelectItem value="placement">Placement Cell</SelectItem>
                <SelectItem value="recruiter">Recruiter</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="w-full">Sign up</Button>
          <div className="text-sm text-muted-foreground text-center">
            Already have an account? <Link to="/login" className="text-primary hover:underline">Log in</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
