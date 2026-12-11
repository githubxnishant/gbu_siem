
import { useState, type FormEvent } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const roleIds: Record<string, string> = {
    Dean: "216922f6-3d39-4fdd-bc30-523e997f7a8b",
    HOD: "67a0aeb4-9706-48fb-a198-c7a0ff573d41",
    Library: "0d87788b-6815-42b0-a017-f23aa2d0fc0d",
    Admin: "87af1e89-9594-4603-93f1-2432b664f28b"
};

export default function App() {
    const [role, setRole] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!role || !username.trim() || !password) return;
        const id = roleIds[role];
        if (!id) return;
        document.cookie = `role=${encodeURIComponent(role.toLowerCase())}; path=/; SameSite=Lax`;
        document.cookie = `id=${encodeURIComponent(id)}; path=/; SameSite=Lax`;
        navigate("/private/dashboard");
    };

    return (
        <div className="flex min-h-dvh w-full flex-col bg-background font-sans text-foreground">
            <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 sm:py-12 lg:py-16">
                <Card className="w-full max-w-106.5 rounded-none border-border bg-card shadow-none">
                    <CardContent className="px-6 py-8 sm:px-8 sm:py-9 lg:px-10">
                        <img src="/gbu_logo.png" alt="Gautam Buddha University" className="mb-5 mx-auto size-20 object-contain" />
                        <h1 className="mb-2 flex w-full justify-center text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-[2rem]">
                            Admin Panel
                        </h1>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                            <div className="flex flex-col gap-2.5">
                                <Label htmlFor="role" className="text-sm font-normal text-muted-foreground sm:text-base">
                                    Role
                                </Label>
                                <Select value={role} onValueChange={(value) => setRole(value ?? "")}>
                                    <SelectTrigger id="role" className="h-11 w-full rounded-none border-input bg-background px-3.5 text-sm text-foreground shadow-none transition-colors focus:ring-1 focus:ring-ring focus:ring-offset-0 sm:text-base">
                                        <SelectValue placeholder="Select User Role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Dean">Dean</SelectItem>
                                        <SelectItem value="HOD">Head of Department</SelectItem>
                                        <SelectItem value="Library">Library</SelectItem>
                                        <SelectItem value="Admin">System Administrator</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex flex-col gap-2.5">
                                <Label htmlFor="username" className="text-sm font-normal text-muted-foreground sm:text-base">
                                    Username
                                </Label>
                                <Input id="username" type="text" placeholder="Enter your Username" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required className="h-11 rounded-none border-input bg-background px-3.5 text-sm text-foreground shadow-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-0 sm:text-base" />
                            </div>

                            <div className="flex flex-col gap-2.5">
                                <Label htmlFor="password" className="text-sm font-normal text-muted-foreground sm:text-base">
                                    Password
                                </Label>
                                <Input id="password" type="password" required placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" className="h-11 rounded-none border-input bg-background px-3.5 text-sm text-foreground shadow-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-0 sm:text-base" />
                            </div>

                            <Button type="submit" disabled={!role || !username.trim() || !password} className="h-11 w-full rounded-none bg-primary/90 text-base font-medium text-primary-foreground shadow-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                                Login
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
