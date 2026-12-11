
import { useState, type FormEvent, type ChangeEvent, useEffect } from "react";
import { Router, useNavigate } from "react-router-dom";

import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    ShieldCheck,
    IdCard,
    GraduationCap,
    Upload,
    Mail,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    RadioGroup,
    RadioGroupItem,
} from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

type ApplicationType = "ID_CARD" | "COLLEGE_ID";

export default function Apply() {
    const navigate = useNavigate();

    const [applicationType, setApplicationType] = useState<ApplicationType>("ID_CARD");

    const [formData, setFormData] = useState({
        registrationNo: "",
        studentName: "",
        fatherName: "",
        dob: "",
        bloodGroup: "",
        gender: "",
        schoolDepartment: "",
        programme: "",
        branch: "",
        admissionDate: "",
        validUpto: "",
        homeAddress: "",
        mobileNumber: "",
        fatherMobileNumber: "",
        email: "",
        status: "student"
    });
    
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const [consent, setConsent] = useState(false)

    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!consent) {
            setError("Please accept the declaration and consent.");
            return;
        }

        setSubmitting(true);

        try {
            const payload = {
                applicationType,
                ...formData
            };

            const response = await fetch(
                "http://localhost:5000/api/applications",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(payload),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Application submission failed.");
            }

            setSuccess(result.message);

            navigate("/student/application");
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Unable to submit application."
            );
        } finally {
            setSubmitting(false);
        }
    };

    useEffect(() => {
        const student = {
            registrationNo: "2300100880",
            studentName: "Nishant Chauhan",
            fatherName: "Sanjay Chauhan",
            dob: "2002-05-15",
            bloodGroup: "O+",
            gender: "Male",
            schoolDepartment: "CSE",
            programme: "B.Tech",
            branch: "CSE (Data Science)",
            admissionDate: "2022-08-15",
            validUpto: "2026",
            homeAddress: "Gaur City, Greater Noida, U.P.",
            mobileNumber: "7428767022",
            fatherMobileNumber: "9876501234",
            email: "mailxnishant@gmail.com",
        };
        if (student) {
            setFormData((prev) => ({
                ...prev,
                registrationNo: student.registrationNo || "",
                studentName: student.studentName || "",
                fatherName: student.fatherName || "",
                dob: student.dob || "",
                bloodGroup: student.bloodGroup || "",
                gender: student.gender || "",
                schoolDepartment: student.schoolDepartment || "",
                programme: student.programme || "",
                branch: student.branch || "",
                admissionDate: student.admissionDate || "",
                validUpto: student.validUpto || "",
                homeAddress: student.homeAddress || "",
                mobileNumber: student.mobileNumber || "",
                fatherMobileNumber: student.fatherMobileNumber || "",
                email: student.email || "",
            }));
        }
    }, []);

    return (
        <div className="mx-auto w-full">

            {/* Back Button */}

            <Button
                variant="ghost"
                className="mb-6 gap-2"
                onClick={() => navigate(-1)}
            >
                <ArrowLeft className="h-4 w-4" />
                Back
            </Button>

            {/* Page Header */}
            <div className="mb-8 space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">
                    Application Portal
                </h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Application Type */}

                <Card className="border-border/70 shadow-sm">

                    <CardHeader>
                        <CardTitle className="text-xl">
                            Select Application Type
                        </CardTitle>

                        <CardDescription>
                            Choose the type of identity card you want to apply for.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>

                        <RadioGroup
                            value={applicationType}
                            onValueChange={(value) =>
                                setApplicationType(value as ApplicationType)
                            }
                            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                        >

                            <Label
                                htmlFor="id-card"
                                className={`flex cursor-pointer items-center gap-4 rounded-xl border p-5 transition-colors ${applicationType === "ID_CARD"
                                    ? "border-primary bg-primary/5"
                                    : "border-border hover:bg-muted/50"
                                    }`}
                            >
                                <RadioGroupItem
                                    value="ID_CARD"
                                    id="id-card"
                                />

                                <IdCard className="h-7 w-7 text-primary" />

                                <div className="space-y-1">
                                    <p className="font-semibold">
                                        Student ID
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Apply for your institutional ID card.
                                    </p>
                                </div>
                            </Label>

                            <Label
                                htmlFor="college-id"
                                className={`flex cursor-pointer items-center gap-4 rounded-xl border p-5 transition-colors ${applicationType === "COLLEGE_ID"
                                    ? "border-primary bg-primary/5"
                                    : "border-border hover:bg-muted/50"
                                    }`}
                            >
                                <RadioGroupItem
                                    value="COLLEGE_ID"
                                    id="college-id"
                                />

                                <Mail className="h-7 w-7 text-primary" />

                                <div className="space-y-1">
                                    <p className="font-semibold">
                                        College Mail
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Apply for your college email id.
                                    </p>
                                </div>
                            </Label>

                        </RadioGroup>

                    </CardContent>
                </Card>

                {/* Personal Information */}

                <Card className="border-border/70 shadow-sm">

                    <CardHeader>
                        <CardTitle className="text-xl">
                            Personal Information
                        </CardTitle>

                        <CardDescription>
                            Enter your personal and identification details.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        <div className="space-y-2">
                            <Label htmlFor="registrationNo">
                                Registration No. *
                            </Label>

                            <Input
                                id="registrationNo"
                                name="registrationNo"
                                placeholder="16ICS005"
                                value={formData.registrationNo}
                                onChange={handleChange}
                                required
                            />

                            <p className="text-xs text-muted-foreground">
                                Enter without "/", for example: 16ICS005
                            </p>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="studentName">
                                Student Name *
                            </Label>

                            <Input
                                id="studentName"
                                name="studentName"
                                placeholder="Enter student name"
                                value={formData.studentName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="fatherName">
                                Father's Name *
                            </Label>

                            <Input
                                id="fatherName"
                                name="fatherName"
                                placeholder="Enter father's name"
                                value={formData.fatherName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="dob">
                                Date of Birth *
                            </Label>

                            <Input
                                id="dob"
                                name="dob"
                                type="date"
                                value={formData.dob}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Blood Group *</Label>

                            <Select
                                value={formData.bloodGroup}
                            // onValueChange={(value) =>
                            //     setFormData((prev) => ({
                            //         ...prev,
                            //         bloodGroup: value,
                            //     }))
                            // }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select blood group" />
                                </SelectTrigger>

                                <SelectContent>
                                    {[
                                        "A+", "A-", "B+", "B-",
                                        "AB+", "AB-", "O+", "O-",
                                    ].map((group) => (
                                        <SelectItem key={group} value={group}>
                                            {group}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label>Gender *</Label>

                            <Select
                                value={formData.gender}
                            // onValueChange={(value) =>
                            //     setFormData((prev) => ({
                            //         ...prev,
                            //         gender: value,
                            //     }))
                            // }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select gender" />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectItem value="Male">Male</SelectItem>
                                    <SelectItem value="Female">Female</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                    </CardContent>
                </Card>

                {/* Academic Information */}

                <Card className="border-border/70 shadow-sm">

                    <CardHeader>
                        <CardTitle className="text-xl">
                            Academic Information
                        </CardTitle>

                        <CardDescription>
                            Enter your school, department and programme details.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        <div className="space-y-2">
                            <Label htmlFor="schoolDepartment">
                                School/Department *
                            </Label>

                            <Input
                                id="schoolDepartment"
                                name="schoolDepartment"
                                placeholder="Enter school/department"
                                value={formData.schoolDepartment}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="programme">
                                Programme *
                            </Label>

                            <Input
                                id="programme"
                                name="programme"
                                placeholder="Enter programme"
                                value={formData.programme}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="branch">
                                Branch *
                            </Label>

                            <Input
                                id="branch"
                                name="branch"
                                placeholder="Enter branch"
                                value={formData.branch}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="admissionDate">
                                Date of Admission *
                            </Label>

                            <Input
                                id="admissionDate"
                                name="admissionDate"
                                type="date"
                                value={formData.admissionDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="validUpto">
                                Valid upto (year) *
                            </Label>

                            <Input
                                id="validUpto"
                                name="validUpto"
                                type="number"
                                min="2000"
                                max="2100"
                                placeholder="e.g. 2028"
                                value={formData.validUpto}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </CardContent>
                </Card>

                {/* Contact Information */}

                <Card className="border-border/70 shadow-sm">

                    <CardHeader>
                        <CardTitle className="text-xl">
                            Contact Information
                        </CardTitle>

                        <CardDescription>
                            Provide your address and contact details.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        <div className="space-y-2 sm:col-span-2">
                            <Label htmlFor="homeAddress">
                                Home Address (with pin code) *
                            </Label>

                            <Textarea
                                id="homeAddress"
                                name="homeAddress"
                                placeholder="Enter complete home address with pin code"
                                value={formData.homeAddress}
                                onChange={handleChange}
                                rows={4}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="mobileNumber">
                                Mobile Number *
                            </Label>

                            <Input
                                id="mobileNumber"
                                name="mobileNumber"
                                type="tel"
                                pattern="[0-9]{10}"
                                maxLength={10}
                                placeholder="10-digit mobile number"
                                value={formData.mobileNumber}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="fatherMobileNumber">
                                Father's Mobile Number *
                            </Label>

                            <Input
                                id="fatherMobileNumber"
                                name="fatherMobileNumber"
                                type="tel"
                                pattern="[0-9]{10}"
                                maxLength={10}
                                placeholder="10-digit mobile number"
                                value={formData.fatherMobileNumber}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="space-y-2 sm:col-span-2">
                            <Label htmlFor="email">
                                Email *
                            </Label>

                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Enter email address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </CardContent>
                </Card>

                {/* Error Message */}
                {error && (
                    <Alert variant="destructive">
                        <AlertDescription>
                            {error}
                        </AlertDescription>
                    </Alert>
                )}

                {/* Success Message */}

                {success && (
                    <Alert className="border-green-600/30 text-green-700">
                        <CheckCircle2 className="h-4 w-4" />
                        <AlertDescription>
                            {success}
                        </AlertDescription>
                    </Alert>
                )}

                {/* Submit Application */}


                <Card className="overflow-hidden rounded-2xl border-border/70 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-xl">Declaration & Consent</CardTitle>
                        <CardDescription>Please review your details before submitting this application.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Label htmlFor="consent" className={`flex justify-start items-center cursor-pointer rounded-xl border p-4 transition-colors ${consent ? "border-primary bg-primary/5" : "border-border hover:bg-muted/50"}`}>
                            <RadioGroup value={consent ? "agree" : ""} onValueChange={(value) => setConsent(value === "agree")} className="pt-0.5 flex items-center gap-3">
                                <RadioGroupItem id="consent" value="agree" />
                                <p className="text-sm leading-relaxed text-muted-foreground">I confirm that the information and documents provided in this application are accurate and complete to the best of my knowledge. I understand that incorrect or misleading information may affect the processing of my application.</p>
                            </RadioGroup>
                        </Label>
                    </CardContent>
                </Card>
                <div className="flex flex-col gap-3 sm:flex-row">

                    <Button
                        type="submit"
                        className="w-full gap-2"
                        disabled={submitting || !!success || !consent}
                    >
                        {submitting ? "Submitting..." : "Submit Application"}

                        {!submitting && (
                            <ArrowRight className="h-4 w-4" />
                        )}
                    </Button>

                </div>
            </form>
        </div>
    );
}