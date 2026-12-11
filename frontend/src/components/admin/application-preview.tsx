import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  UserRound,
  GraduationCap,
  Contact,
  ImagePlus,
  FileImage,
  Loader2,
  AlertCircle,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Application = {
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
  photoUrl: string;
  signatureUrl: string;
  status: "pending" | "approved" | "rejected";
};

type Props = {
  accessToken?: string;
};

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function Field({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) {
  return (
    <div className="min-w-0 space-y-1.5">
      <p className="text-xs font-medium text-gray-500">{label}</p>
      <p className="break-words text-sm font-medium text-gray-900">
        {value !== undefined && value !== null && value !== ""
          ? value
          : "Not provided"}
      </p>
    </div>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Card className="rounded-md border-gray-200 shadow-none">
      <CardHeader className="px-5 pb-2 pt-4">
        <CardTitle className="flex items-center gap-2 text-base font-semibold">
          <span className="text-gray-500">{icon}</span>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-x-6 gap-y-5 px-5 pb-5 pt-3 sm:grid-cols-2 xl:grid-cols-3">
        {children}
      </CardContent>
    </Card>
  );
}

function DocumentPreview({
  title,
  url,
}: {
  title: string;
  url: string;
}) {
  return (
    <Card className="rounded-md border-gray-200 shadow-none">
      <CardHeader className="px-5 pb-2 pt-4">
        <CardTitle className="flex items-center gap-2 text-base font-semibold">
          <FileImage className="h-4 w-4 text-gray-500" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-5 pb-5 pt-2">
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <img
              src={url}
              alt={title}
              loading="lazy"
              className="max-h-64 w-full rounded-md border border-gray-200 bg-gray-50 object-contain"
            />
            <p className="mt-2 text-xs text-blue-600">
              View original image
            </p>
          </a>
        ) : (
          <div className="flex min-h-40 items-center justify-center rounded-md border border-dashed border-gray-200 bg-gray-50 text-sm text-gray-400">
            Document not available
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function ApplicationPreview({ accessToken }: Props) {
  const { id } = useParams<{ id: string }>();

  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id || !/^[1-9]\d*$/.test(id)) {
      setApplication(null);
      setError("Invalid application ID.");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchApplication = async () => {
      setLoading(true);
      setError("");
      setApplication(null);

      try {
        const response = await fetch(
          `${API_URL}/api/applications/${encodeURIComponent(id)}/preview`,
          {
            method: "GET",
            headers: {
              Accept: "application/json",
              ...(accessToken
                ? { Authorization: `Bearer ${accessToken}` }
                : {}),
            },
            credentials: "include",
            cache: "no-store",
            signal: controller.signal,
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to fetch application details."
          );
        }

        setApplication(result.data);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchApplication();

    return () => controller.abort();
  }, [id, accessToken]);

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <Loader2 className="h-5 w-5 animate-spin" />
          Fetching application details...
        </div>
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 text-center">
        <AlertCircle className="h-8 w-8 text-red-500" />
        <p className="text-sm font-medium text-gray-800">
          {error || "Application not found."}
        </p>
      </div>
    );
  }

  const statusStyles = {
    pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
    approved: "bg-green-50 text-green-700 border-green-200",
    rejected: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <div className="mx-auto max-w-[1450px] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-medium tracking-tight text-gray-900">
              Application details
            </h1>
            <p className="mt-1 text-xs text-gray-500">
              Registration No: {application.registrationNo}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[2fr_0.95fr]">
          <div className="space-y-4">
            <Section
              title="Personal details"
              icon={<UserRound className="h-4 w-4" />}
            >
              <Field label="Registration No." value={application.registrationNo} />
              <Field label="Student Name" value={application.studentName} />
              <Field label="Father's Name" value={application.fatherName} />
              <Field label="Date of Birth" value={application.dob} />
              <Field label="Blood Group" value={application.bloodGroup} />
              <Field label="Gender" value={application.gender} />
            </Section>

            <Section
              title="Academic details"
              icon={<GraduationCap className="h-4 w-4" />}
            >
              <Field label="School/Department" value={application.schoolDepartment} />
              <Field label="Programme" value={application.programme} />
              <Field label="Branch" value={application.branch} />
              <Field label="Date of Admission" value={application.admissionDate} />
              <Field label="Valid Upto" value={application.validUpto} />
              <Field label="Application Type" value={application.applicationType} />
            </Section>

            <Section
              title="Contact details"
              icon={<Contact className="h-4 w-4" />}
            >
              <div className="sm:col-span-2 xl:col-span-3">
                <Field
                  label="Home Address (with pin code)"
                  value={application.homeAddress}
                />
              </div>
              <Field label="Mobile Number" value={application.mobileNumber} />
              <Field label="Father's Mobile Number" value={application.fatherMobileNumber} />
              <Field label="Email" value={application.email} />
            </Section>
          </div>

          <div className="space-y-4">
            <DocumentPreview
              title="Passport photo"
              url={application.photoUrl}
            />

            <DocumentPreview
              title="Signature"
              url={application.signatureUrl}
            />

            <Card className="rounded-md border-gray-200 shadow-none">
              <CardHeader className="px-5 pb-2 pt-4">
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                  <ImagePlus className="h-4 w-4 text-gray-500" />
                  Application information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 px-5 pb-5 pt-2">
                <Field label="Application ID" value={application.id} />
                <Field label="Application Type" value={application.applicationType} />
                <Field label="Status" value={application.status?.toUpperCase()} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}