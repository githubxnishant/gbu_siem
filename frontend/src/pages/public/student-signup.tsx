import { useState } from "react";
import logo from "/gbu_logo.png";
import { Eye, EyeOff, LockKeyhole, Mail, UserRound, GraduationCap, Hash, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "react-router-dom";

export default function StudentSignup() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <main className="min-h-screen bg-background flex items-center justify-center p-4 sm:p-6">
            <div className="grid w-full max-w-5xl min-h-[680px] overflow-hidden rounded-2xl bg-card shadow-2xl lg:grid-cols-2">
                <section className="hidden lg:flex flex-col items-center justify-center bg-muted px-12 text-center">
                    <div className="flex size-32 items-center justify-center rounded-full bg-background shadow-xl">
                        <img src={logo} alt="GBU Logo"  />
                    </div>
                    <h1 className="mt-12 text-4xl font-extrabold tracking-tight">SIEM Portal</h1>
                    <p className="mt-4 max-w-sm text-lg text-muted-foreground">Create your account.</p>
                </section>

                <section className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-14">
                    <div className="mb-8 text-center">
                        <h2 className="text-3xl font-bold tracking-tight">Create Account</h2>
                    </div>

                    <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); }}>
                        <div className="space-y-2">
                            <Label htmlFor="fullname">Full Name</Label>
                            <div className="relative">
                                <UserRound className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input id="fullname" name="fullname" placeholder="Enter your full name" autoComplete="name" required className="h-12 pl-10" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="rollNumber">Roll Number</Label>
                            <div className="relative">
                                <Hash className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input id="rollNumber" name="rollNumber" placeholder="Enter your roll number" autoComplete="off" required className="h-12 pl-10" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input id="email" name="email" type="email" placeholder="Enter your email address" autoComplete="email" required className="h-12 pl-10" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <LockKeyhole className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input id="password" name="password" type={showPassword ? "text" : "password"} placeholder="Create a password" autoComplete="new-password" required minLength={8} className="h-12 pl-10 pr-11" />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
                            </div>
                        </div>

                        <Button type="submit" className="h-12 w-full text-base font-semibold">
                            Create Account <ArrowRight className="ml-2 size-4" />
                        </Button>
                    </form>

                    <div className="mt-8 text-center text-sm text-muted-foreground">
                        Already have an account? <Link to="/login" className="font-semibold text-primary hover:underline">Sign In</Link>
                    </div>
                </section>
            </div>
        </main>
    );
}