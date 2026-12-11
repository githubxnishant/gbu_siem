
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { useNavigate } from "react-router-dom";

export interface Application {
    id: string;
    formApplied: string;
    currentStatus: string;
    createdAt: string;
}

interface AllFormsProps {
    userName?: string;
    onTrackApplication?: (applicationId: string) => void;
}

interface ApiApplication {
    id: number | string;
    applicationType: string;
    status: string;
    createdAt: string;
}

export default function StudentForms({
    userName = "Student",
    onTrackApplication,
}: AllFormsProps) {
    const navigate = useNavigate();

    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    "http://localhost:5000/api/applications/my",
                    {
                        method: "GET",
                        headers: {
                            "Content-Type": "application/json",
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch applications.");
                }

                const result = await response.json();

                // Supports either an array or { applications: [...] }
                const data: ApiApplication[] = Array.isArray(result)
                    ? result
                    : result.applications ?? [];

                // Sort by createdAt DESC (newest first)
                const sortedApplications = [...data].sort(
                    (a, b) =>
                        new Date(b.createdAt).getTime() -
                        new Date(a.createdAt).getTime()
                );

                const formattedApplications = sortedApplications.map(
                    (application) => ({
                        id: String(application.id),

                        formApplied:
                            application.applicationType?.toUpperCase() === "COLLEGE_ID"
                                ? "College Email"
                                : application.applicationType?.toUpperCase() === "ID_CARD"
                                    ? "Identity Card"
                                    : application.applicationType,

                        currentStatus: application.status,

                        createdAt: new Date(
                            application.createdAt
                        ).toLocaleString(),
                    })
                );

                setApplications(formattedApplications);

            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Something went wrong."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchApplications();
    }, []);

    const handleTrackApplication = (applicationId: string) => {
        if (onTrackApplication) {
            onTrackApplication(applicationId);
        } else {
            navigate(`/student/application/${applicationId}`);
        }
    };

    return (
        <main className="w-full space-y-1 px-3 py-4">
            <header>
                <h1 className="text-[22px] leading-7 font-normal tracking-tight">
                    Welcome, {userName}
                </h1>
                <p className="text-base font-normal">All Forms:</p>
            </header>

            <div className="w-full overflow-x-auto">
                <Table className="min-w-[750px]">
                    <TableHeader>
                        <TableRow className="border-none bg-white hover:bg-white dark:bg-card">
                            <TableHead className="h-[42px] px-3 text-xs font-normal text-foreground">
                                Application ID
                            </TableHead>

                            <TableHead className="h-[42px] px-3 text-xs font-normal text-foreground">
                                Form Applied
                            </TableHead>

                            <TableHead className="h-[42px] px-3 text-xs font-normal text-foreground">
                                Current Status
                            </TableHead>

                            <TableHead className="h-[42px] px-3 text-xs font-normal text-foreground">
                                Created At
                            </TableHead>

                            <TableHead className="h-[42px] px-3 text-xs font-normal text-foreground">
                                Actions
                            </TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center">
                                    Loading applications...
                                </TableCell>
                            </TableRow>
                        ) : error ? (
                            <TableRow>
                                <TableCell
                                    colSpan={5}
                                    className="h-24 text-center text-red-500"
                                >
                                    {error}
                                </TableCell>
                            </TableRow>
                        ) : applications.length > 0 ? (
                            applications.map((application) => {
                                const status = application.currentStatus
                                    ?.toLowerCase()
                                    .trim();

                                const validStatuses = [
                                    "student",
                                    "hod",
                                    "dean",
                                    "library",
                                    "admin",
                                    "approved",
                                ];

                                const displayStatus = validStatuses.includes(status)
                                    ? status.toUpperCase()
                                    : "REJECTED";

                                return (
                                    <TableRow
                                        key={application.id}
                                        className="border-none hover:bg-transparent"
                                    >
                                        <TableCell className="px-3 py-3 text-sm whitespace-nowrap">
                                            {application.id}
                                        </TableCell>

                                        <TableCell className="px-3 py-3 text-sm whitespace-nowrap">
                                            {application.formApplied}
                                        </TableCell>

                                        <TableCell className="px-3 py-3 text-sm whitespace-nowrap">
                                            {displayStatus}
                                        </TableCell>

                                        <TableCell className="px-3 py-3 text-sm whitespace-nowrap">
                                            {application.createdAt}
                                        </TableCell>

                                        <TableCell className="px-3 py-3">
                                            <Button
                                                size="sm"
                                                className="h-6 rounded-[2px] bg-[#477BFF] px-2.5 text-[10px] font-semibold text-white hover:bg-[#3267ED]"
                                                onClick={() =>
                                                    handleTrackApplication(application.id)
                                                }
                                            >
                                                View Application Status
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                );
                            })
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={5}
                                    className="h-24 text-center text-sm text-muted-foreground"
                                >
                                    No applications found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </main>
    );
}