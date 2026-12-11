
import { useState } from "react";
import logo from "/gbu_logo.png";
import { Eye, EyeOff, LockKeyhole, GraduationCap, Hash, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Link, useNavigate } from "react-router-dom";

export default function StudentLogin() {
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [rollNumber, setRollNumber] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e: any) => {
        e.preventDefault();

        document.cookie = "role=student; path=/; SameSite=Lax";
        document.cookie = "id=d6690a67-1c17-4200-80bc-1b181404611b; path=/; SameSite=Lax";

        navigate("/student/dashboard");
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-background p-4 sm:p-8">
            <div className="grid min-h-[680px] w-full max-w-5xl overflow-hidden rounded-2xl bg-card shadow-2xl lg:grid-cols-2">
                <section className="hidden flex-col items-center justify-center bg-muted px-12 text-center lg:flex">
                    <div className="flex size-32 items-center justify-center rounded-full bg-background shadow-xl">
                        <img src={logo} alt="GBU Logo" className="size-full rounded-full object-contain" />
                    </div>
                    <h1 className="mt-12 text-4xl font-extrabold tracking-tight">Welcome Back!</h1>
                    <p className="mt-4 max-w-sm text-lg text-muted-foreground">Sign in to continue to the SIEM Portal.</p>
                </section>

                <section className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-14">
                    <div className="mb-10 text-center">
                        <div className="mx-auto mb-5 flex size-20 items-center justify-center rounded-full border-4 border-primary bg-background">
                            <GraduationCap className="size-10 text-primary" />
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight">Login</h2>
                        <p className="mt-2 text-sm text-muted-foreground">Sign in to continue to SIEM Portal of GBU</p>
                    </div>

                    <form className="space-y-6" onSubmit={handleLogin}>
                        <div className="space-y-2">
                            <Label htmlFor="rollNumber">Roll Number</Label>
                            <div className="relative">
                                <Hash className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input id="rollNumber" name="rollNumber" value={rollNumber} onChange={(e) => setRollNumber(e.target.value)} placeholder="Enter your roll number" autoComplete="username" required className="h-12 pl-10" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <LockKeyhole className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? "text" : "password"} placeholder="Enter your password" autoComplete="current-password" required className="h-12 pl-10 pr-11" />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                                <Checkbox id="rememberMe" checked={rememberMe} onCheckedChange={(value) => setRememberMe(value === true)} />
                                <Label htmlFor="rememberMe" className="text-sm font-normal text-muted-foreground">Keep me signed in</Label>
                            </div>
                            <Link to="/forgot-password" className="text-sm font-medium text-primary hover:underline">Forgot password?</Link>
                        </div>

                        <Button type="submit" className="h-12 w-full text-base font-semibold">
                            Login <ArrowRight className="ml-2 size-4" />
                        </Button>
                    </form>

                    <div className="mt-8 text-center text-sm text-muted-foreground">
                        Don't have an account? <Link to="/signup" className="font-semibold text-primary hover:underline">Create Now</Link>
                    </div>
                </section>
            </div>
        </main>
    );
}
