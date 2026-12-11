"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

export interface StudentApplication {
    id: number;
    applicationType: string;
    registrationNo: string;
    studentName: string;
    fatherName: string;
    dob: string;
    bloodGroup: string;
    gender: string;
    schoolDepartment: string;
    programme: string;
    branch: string;
    admissionDate: string;
    validUpto: number;
    homeAddress: string;
    mobileNumber: string;
    fatherMobileNumber: string;
    email: string;
    status: string;
    photoUrl: string;
    signatureUrl: string;
    createdAt: string;
}

interface StudentApplicationsDashboardProps {
    onApprove?: (application: StudentApplication) => void;
    onReject?: (application: StudentApplication) => void;
}

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [applications, setApplications] = useState<StudentApplication[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [rejectApplication, setRejectApplication] = useState<StudentApplication | null>(null);
    const [rejectionReason, setRejectionReason] = useState("");
    const [actionLoading, setActionLoading] = useState(false);
    const [actionError, setActionError] = useState("");

    const fetchApplications = async () => {
        try {
            setLoading(true);
            setError("");

            const role = document.cookie.split("; ").find((row) => row.startsWith("role="))?.split("=")[1];

            const response = await fetch("http://localhost:5000/api/applications/fetch-applications", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ role }),
                credentials: "include",
                cache: "no-store",
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Failed to fetch applications");

            setApplications(data.applications || []);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    const submitDecision = async (application: StudentApplication, action: "approve" | "reject", reason?: string) => {
        try {
            setActionLoading(true);
            setActionError("");

            const role = document.cookie.split("; ").find((row) => row.startsWith("role="))?.split("=")[1];

            const response = await fetch(`http://localhost:5000/api/applications/${application.id}/decision`, {
                method: "PATCH",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action, reason, role, applicationType: application.applicationType }),
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Failed to update application");

            setApplications((previous) => previous.filter((item) => item.id !== application.id));
            setRejectApplication(null);
            setRejectionReason("");
            setActionError("");
        } catch (err) {
            setActionError(err instanceof Error ? err.message : "Something went wrong");
        } finally {
            setActionLoading(false);
        }
    };

    const handleReject = () => {
        if (!rejectApplication || !rejectionReason.trim()) {
            setActionError("Please enter a rejection reason.");
            return;
        }

        submitDecision(rejectApplication, "reject", rejectionReason);
    };

    const handleView = (application: StudentApplication) => {
        navigate(`/private/application/${application.id}`);
    };

    return (
        <div className="w-full space-y-4">
            <div className="space-y-0.5">
                <h1 className="text-2xl font-normal tracking-tight">Dashboard</h1>
                <p className="text-xs text-muted-foreground">Review and manage student applications.</p>
            </div>

            {actionError && !rejectApplication && <p className="text-sm text-red-600">{actionError}</p>}

            <Card className="gap-0 overflow-hidden rounded-md shadow-none">
                <CardHeader className="flex flex-row items-center justify-between gap-2 border-b px-4">
                    <CardTitle className="font-semibold">Student applications</CardTitle>
                    <span className="text-xs text-muted-foreground">{applications.length} applications</span>
                </CardHeader>

                <CardContent className="p-0">
                    <div className="w-full overflow-x-auto">
                        <Table className="min-w-[900px]">
                            <TableHeader>
                                <TableRow className="border-0 bg-muted hover:bg-muted">
                                    <TableHead className="h-[34px] px-4 text-[11px] font-medium text-foreground">Registration no.</TableHead>
                                    <TableHead className="h-[34px] text-[11px] font-medium text-foreground">Student name</TableHead>
                                    <TableHead className="h-[34px] text-[11px] font-medium text-foreground">Application ID</TableHead>
                                    <TableHead className="h-[34px] text-[11px] font-medium text-foreground">Programme</TableHead>
                                    <TableHead className="h-[34px] text-[11px] font-medium text-foreground">Category</TableHead>
                                    <TableHead className="h-[34px] text-[11px] font-medium text-foreground">Applied at</TableHead>
                                    <TableHead className="h-[34px] text-[11px] font-medium text-foreground">Options</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {loading ? (
                                    <TableRow>
                                        <TableCell colSpan={7} className="h-28 text-center text-xs text-muted-foreground">Loading applications...</TableCell>
                                    </TableRow>
                                ) : error ? (
                                    <TableRow>
                                        <TableCell colSpan={7} className="h-28 text-center text-xs text-red-500">{error}</TableCell>
                                    </TableRow>
                                ) : applications.length > 0 ? (
                                    applications.map((application) => (
                                        <TableRow key={application.id} className="h-[37px] odd:bg-background even:bg-muted/35">
                                            <TableCell className="py-1 text-xs text-muted-foreground">{application.id}</TableCell>
                                            <TableCell className="px-4 py-1 text-xs text-muted-foreground">{application.registrationNo}</TableCell>
                                            <TableCell className="py-1 text-xs font-medium">{application.studentName}</TableCell>
                                            <TableCell className="py-1 text-xs text-muted-foreground">{application.programme}</TableCell>
                                            <TableCell className="py-1 text-xs text-muted-foreground">{application.applicationType?.toUpperCase()}</TableCell>
                                            <TableCell className="py-1 text-xs text-muted-foreground">{new Date(application.createdAt).toLocaleString()}</TableCell>
                                            <TableCell className="py-1">
                                                <div className="flex items-center gap-1.5">
                                                    <Button size="sm" variant="outline" disabled={actionLoading} onClick={() => submitDecision(application, "approve")} className="h-6 rounded-sm border-green-200 bg-green-50 px-2.5 text-[11px] font-normal text-green-800 hover:bg-green-100 hover:text-green-900">Approve</Button>
                                                    <Button size="sm" variant="outline" disabled={actionLoading} onClick={() => { setRejectApplication(application); setRejectionReason(""); setActionError(""); }} className="h-6 rounded-sm border-red-200 bg-red-50 px-2.5 text-[11px] font-normal text-red-700 hover:bg-red-100 hover:text-red-800">Reject</Button>
                                                    <Button size="sm" variant="outline" onClick={() => handleView(application)} className="h-6 rounded-sm border-border bg-background px-2.5 text-[11px] font-normal text-blue-700 hover:bg-blue-50 hover:text-blue-800">View</Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={7} className="h-28 text-center text-xs text-muted-foreground">No applications found.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <Dialog open={!!rejectApplication} onOpenChange={(open) => { if (!open && !actionLoading) { setRejectApplication(null); setRejectionReason(""); setActionError(""); } }}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Reject application</DialogTitle>
                    </DialogHeader>

                    <div className="space-y-2">
                        <Textarea value={rejectionReason} onChange={(e) => setRejectionReason(e.target.value)} placeholder="Explain why this application is being rejected..." rows={4} />
                        {actionError && <p className="text-sm text-red-600">{actionError}</p>}
                    </div>

                    <DialogFooter>
                        <Button variant="outline" disabled={actionLoading} onClick={() => setRejectApplication(null)}>Cancel</Button>
                        <Button variant="destructive" disabled={actionLoading || !rejectionReason.trim()} onClick={handleReject}>
                            {actionLoading ? "Rejecting..." : "Confirm rejection"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}