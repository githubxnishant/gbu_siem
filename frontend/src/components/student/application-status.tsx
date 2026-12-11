"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
    UserRound,
    UsersRound,
    Check,
    X,
    Loader2,
} from "lucide-react";
import { useParams } from "react-router-dom";

interface ApplicationStatusData {
    id: number;
    applicationType: string;
    registrationNo: string;
    studentName: string;
    fatherName: string;
    schoolDepartment: string;
    programme: string;
    branch: string;
    status: string;
    photoUrl: string;
    signatureUrl: string;
    createdAt: string;
    admissionDate: string;
    validUpto: number;
}

interface ApplicationStep {
    id: string;
    label: string;
}

const APPLICATION_FLOWS: Record<string, ApplicationStep[]> = {
    id_card: [
        { id: "student", label: "Student" },
        { id: "hod", label: "HOD" },
        { id: "dean", label: "Dean" },
        { id: "library", label: "Library" },
        { id: "approved", label: "Approved" },
    ],

    college_id: [
        { id: "student", label: "Student" },
        { id: "hod", label: "HOD" },
        { id: "dean", label: "Dean" },
        { id: "admin", label: "Admin" },
        { id: "approved", label: "Approved" },
    ],
};

export default function ApplicationStatus() {
    const { id } = useParams();

    const [application, setApplication] =
        useState<ApplicationStatusData | null>(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchApplication = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `http://localhost:5000/api/applications/${id}`,
                    {
                        method: "GET",
                        credentials: "include",
                        cache: "no-store",
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || "Failed to fetch application"
                    );
                }

                setApplication(result.application);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Something went wrong"
                );
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchApplication();
        } else {
            setLoading(false);
            setError("Application ID is missing.");
        }
    }, [id]);

    if (loading) {
        return (
            <div className="flex min-h-[300px] items-center justify-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="size-5 animate-spin" />
                Loading application...
            </div>
        );
    }

    if (error || !application) {
        return (
            <div className="flex min-h-[200px] items-center justify-center text-sm text-red-500">
                {error || "Application not found."}
            </div>
        );
    }

    // Normalize application type
    const applicationType = application.applicationType
        ?.toLowerCase()
        .trim();

    // Get flow according to application type
    const STEPS = APPLICATION_FLOWS[applicationType] || [];

    // Normalize current status
    const currentStatus = application.status
        ?.toLowerCase()
        .trim();

    // Check whether status belongs to the selected flow
    const activeStep = STEPS.findIndex(
        (step) => step.id === currentStatus
    );

    // If status is not part of the flow, treat it as rejected
    const isRejected = activeStep === -1;

    const renderDocumentLink = (
        label: string,
        url?: string
    ) => (
        url ? (
            <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 underline underline-offset-2 hover:text-blue-800"
            >
                View Uploaded {label}
            </a>
        ) : (
            <span className="text-sm text-muted-foreground">
                Not available
            </span>
        )
    );

    return (
        <main className="w-full min-h-full space-y-6">

            {/* Application Information */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                <div className="min-w-0">
                    <label className="mb-1 block text-sm font-normal text-foreground">
                        Application ID:
                    </label>
                    <div className="flex h-10 items-center bg-[#e9ecef] px-4 text-xs text-foreground">
                        {application.id}
                    </div>
                </div>

                <div className="min-w-0">
                    <label className="mb-1 block text-sm font-normal text-foreground">
                        Registration No:
                    </label>
                    <div className="flex h-10 items-center bg-[#e9ecef] px-2 text-xs text-foreground">
                        {application.registrationNo}
                    </div>
                </div>

                <div className="min-w-0">
                    <label className="mb-1 block text-sm font-normal text-foreground">
                        Form Category:
                    </label>
                    <div className="flex h-10 items-center bg-[#e9ecef] px-2 text-xs text-foreground">
                        {application.applicationType}
                    </div>
                </div>

            </section>

            {/* Student Information */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div className="min-w-0">
                    <label className="mb-1 block text-sm font-normal text-foreground">
                        Student Name:
                    </label>
                    <div className="flex h-10 items-center bg-[#e9ecef] px-3 text-xs text-foreground">
                        {application.studentName}
                    </div>
                </div>

                <div className="min-w-0">
                    <label className="mb-1 block text-sm font-normal text-foreground">
                        Programme:
                    </label>
                    <div className="flex h-10 items-center bg-[#e9ecef] px-3 text-xs text-foreground">
                        {application.programme}
                    </div>
                </div>

            </section>

            {/* Uploaded Documents */}
            <section className="mt-3 space-y-2">

                <div className="flex items-center gap-2 text-sm">
                    <span className="w-[108px] shrink-0">
                        Photo:
                    </span>
                    {renderDocumentLink("Photo", application.photoUrl)}
                </div>

                <div className="flex items-center gap-2 text-sm">
                    <span className="w-[108px] shrink-0">
                        Signature:
                    </span>
                    {renderDocumentLink("Signature", application.signatureUrl)}
                </div>

            </section>

            {/* Application Status */}
            <section className="mx-auto mt-8 w-full max-w-[592px]">

                <h2 className="mb-4 text-center text-lg font-medium text-foreground">
                    Application Status
                </h2>

                {isRejected ? 
                (<Card className="rounded-lg border border-red-200 bg-red-50 shadow-none">
                        <CardContent className="flex flex-col items-center gap-2 px-4 py-8">

                            <div className="flex size-12 items-center justify-center rounded-full bg-red-100">
                                <X className="size-6 text-red-600" />
                            </div>

                            <h3 className="text-base font-semibold text-red-700">
                                Application Rejected
                            </h3>

                            <p className="text-center text-sm text-red-600">
                                Reason: {application.status}.
                            </p>

                        </CardContent>
                    </Card>

                ) : (

                    /* Dynamic Application Progress */
                    <Card className="rounded-lg border-0 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.10)]">

                        <CardContent className="px-4 py-5 sm:px-6 sm:py-6">

                            <div className="relative">

                                {/* Progress Lines */}
                                <div className="absolute left-0 right-0 top-[19px] flex">

                                    {STEPS.slice(0, -1).map((step, index) => (

                                        <div
                                            key={step.id}
                                            className="h-[2px] flex-1 bg-[#dedede]"
                                        >
                                            <div
                                                className={`h-full ${
                                                    index < activeStep
                                                        ? "bg-[#4caf50]"
                                                        : "bg-transparent"
                                                }`}
                                            />
                                        </div>

                                    ))}

                                </div>

                                {/* Progress Steps */}
                                <div className="relative flex items-start justify-between">

                                    {STEPS.map((step, index) => {

                                        const isActive = index === activeStep;
                                        const isCompleted = index < activeStep;
                                        const isReached = index <= activeStep;

                                        return (

                                            <div
                                                key={step.id}
                                                className="flex min-w-0 flex-1 flex-col items-center"
                                            >

                                                {/* Step Icon */}
                                                <div
                                                    className={`relative z-10 flex size-[38px] shrink-0 items-center justify-center rounded-full transition-colors ${
                                                        isActive
                                                            ? "border-[6px] border-[#4caf50] bg-[#e5e5e5]"
                                                            : isCompleted
                                                            ? "bg-[#4caf50]"
                                                            : "bg-[#dedede]"
                                                    }`}
                                                >

                                                    {isCompleted ? (

                                                        <Check
                                                            size={17}
                                                            className="text-white"
                                                            strokeWidth={3}
                                                        />

                                                    ) : index === 0 ? (

                                                        <UserRound
                                                            size={15}
                                                            strokeWidth={2.8}
                                                            className="text-black"
                                                        />

                                                    ) : (

                                                        <UsersRound
                                                            size={14}
                                                            className="text-black"
                                                            strokeWidth={2.8}
                                                        />

                                                    )}

                                                </div>

                                                {/* Step Label */}
                                                <span
                                                    className={`mt-2 text-center text-xs ${
                                                        isReached
                                                            ? "font-medium text-foreground"
                                                            : "text-muted-foreground"
                                                    }`}
                                                >
                                                    {step.label}
                                                </span>

                                            </div>

                                        );

                                    })}

                                </div>

                            </div>

                            {/* Current Status */}
                            <p className="mt-6 text-center text-xs text-muted-foreground">

                                Current status:{" "}

                                <span className="font-semibold capitalize text-green-700">
                                    {currentStatus.toUpperCase()}
                                </span>

                            </p>

                        </CardContent>

                    </Card>

                )}

            </section>

        </main>
    );
}
