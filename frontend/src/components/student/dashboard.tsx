import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

export default function StudentDashboardLayout() {
    const navigate = useNavigate();

    return (
        <div className="space-y-6">
            {/* Page heading */}
            <div>
                <h1 className="text-2xl font-semibold tracking-tight">
                    Dashboard
                </h1>
            </div>

            {/* Quick actions */}
            <section className="space-y-4">
                <h2 className="text-sm font-medium">
                    Quick actions
                </h2>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

                    {/* Card 1: Apply for ID */}
                    <Card className="flex min-h-[220px] flex-col">
                        <CardHeader className="space-y-3">
                            <p className="text-[10px] font-medium uppercase text-muted-foreground">
                                ID Card Application
                            </p>
                            <CardTitle className="text-lg">
                                Apply for an ID card
                            </CardTitle>
                            <CardDescription>
                                Start a new application for your university ID card.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="mt-auto">
                            <Button onClick={() => navigate("/student/application/form")}>
                                Apply now
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Card 2: Manage cards */}
                    <Card className="flex min-h-[220px] flex-col">
                        <CardHeader className="space-y-3">
                            <p className="text-[10px] font-medium uppercase text-muted-foreground">
                                Cards & Applications
                            </p>

                            <CardTitle className="text-lg">
                                Manage your cards
                            </CardTitle>

                            <CardDescription>
                                Access your ID cards or review your previous applications.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="mt-auto flex flex-wrap gap-3">
                            <Button
                                variant="outline"
                                onClick={() => navigate("/student/application")}
                            >
                                My Applications
                            </Button>
                        </CardContent>
                    </Card>

                </div>
            </section>
        </div>
    );
}