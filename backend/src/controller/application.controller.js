import { eq, and } from "drizzle-orm";
import { db } from "../config/db.js";
import { applications } from "../db/schema.js";

export const submitApplication = async (req, res) => {
    try {
        const {
            applicationType,
            registrationNo,
            studentName,
            fatherName,
            dob,
            bloodGroup,
            gender,
            schoolDepartment,
            programme,
            branch,
            admissionDate,
            validUpto,
            homeAddress,
            mobileNumber,
            fatherMobileNumber,
            email,
        } = req.body;

        const photo = "/uploads/student-photo.jpg";
        const signature = "/uploads/student-signature.jpg";

        const requiredFields = {
            applicationType,
            registrationNo,
            studentName,
            fatherName,
            dob,
            bloodGroup,
            gender,
            schoolDepartment,
            programme,
            branch,
            admissionDate,
            validUpto,
            homeAddress,
            mobileNumber,
            fatherMobileNumber,
            email,
        };

        const missingFields = Object.entries(requiredFields)
            .filter(([key, value]) =>
                value === undefined || value === null || value === ""
            )
            .map(([key]) => key);

        if (missingFields.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields.",
                missingFields,
            });
        }

        if (!["ID_CARD", "COLLEGE_ID"].includes(applicationType)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application type.",
            });
        }

        if (
            !/^[0-9]{10}$/.test(mobileNumber) ||
            !/^[0-9]{10}$/.test(fatherMobileNumber)
        ) {
            return res.status(400).json({
                success: false,
                message: "Mobile numbers must contain exactly 10 digits.",
            });
        }

        if (
            !/^\d{4}-\d{2}-\d{2}$/.test(dob) ||
            !/^\d{4}-\d{2}-\d{2}$/.test(admissionDate)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid date format.",
            });
        }

        const [application] = await db
            .insert(applications)
            .values({
                applicationType,

                registrationNo,
                studentName,
                fatherName,

                dob,
                bloodGroup,
                gender,

                schoolDepartment,
                programme,
                branch,

                admissionDate,
                validUpto: Number(validUpto),

                homeAddress,

                mobileNumber,
                fatherMobileNumber,
                email,

                status: "hod",

                photoUrl: photo,
                signatureUrl: signature,
            })
            .returning();

        return res.status(201).json({
            success: true,
            message: "Application submitted successfully!",
            data: application,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to submit application.",
        });
    }
};

export const getMyApplications = async (req, res) => {
    try {
        const result = await db
            .select()
            .from(applications)
        return res.status(200).json({
            applications: result,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch applications",
        });
    }
};

export const getApplications = async (req, res) => {
    try {
        const { role } = req.body;
        const result = await db
            .select()
            .from(applications)
            .where(eq(applications.status, role))
            .orderBy(applications.createdAt);
        return res.status(200).json({
            success: true,
            count: result.length,
            applications: result,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch applications",
        });
    }
};

export const getApplicationById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "Invalid application ID" });
        }
        const [application] = await db.select().from(applications).where(eq(applications.id, id)).limit(1);
        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }
        return res.status(200).json({ success: true, application });
    } catch (error) {
        return res.status(500).json({ message: "Failed to fetch application" });
    }
};

export const reviewApplication = async (req, res) => {
    const VALID_ROLES = ["hod", "dean", "library", "admin"];
    try {
        const id = Number(req.params.id);
        const { action, reason, role } = req.body;

        if (!VALID_ROLES.includes(role)) {
            return res.status(403).json({ message: "Unauthorized role" });
        }

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "Invalid application ID" });
        }

        if (!["approve", "reject"].includes(action)) {
            return res.status(400).json({ message: "Invalid decision" });
        }

        if (action === "reject" && (!reason || !reason.trim())) {
            return res.status(400).json({ message: "Rejection reason is required" });
        }

        const [application] = await db.select().from(applications).where(eq(applications.id, id)).limit(1);

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        if (application.status !== role) {
            return res.status(403).json({ message: "This application is not assigned to your role" });
        }

        let nextStatus;

        if (action === "reject") {
            nextStatus = reason;
        } else {
            switch (role) {
                case "hod":
                    nextStatus = "dean";
                    break;
                case "dean":
                    switch (application.applicationType?.trim().toLowerCase()) {
                        case "id_card":
                            nextStatus = "library";
                            break;
                        case "college_id":
                            nextStatus = "admin";
                            break;
                        default:
                            return res.status(400).json({ message: "Invalid application type" });
                    }
                    break;
                case "library":
                    nextStatus = "approved";
                    break;
                case "admin":
                    nextStatus = "approved";
                    break;
                default:
                    return res.status(403).json({ message: "Invalid role" });
            }
        }

        // Update only if the application is still assigned to this role.
        const [updatedApplication] = await db.update(applications)
            .set({
                status: nextStatus,
                rejectionReason: action === "reject" ? reason.trim() : null,
            })
            .where(and(eq(applications.id, id), eq(applications.status, role)))
            .returning();

        if (!updatedApplication) {
            return res.status(409).json({ message: "Application was already reviewed. Please refresh." });
        }

        return res.status(200).json({
            success: true,
            message: action === "reject" ? "Application rejected successfully" : `Application forwarded to ${nextStatus}`,
            application: updatedApplication,
        });
    } catch (error) {
        return res.status(500).json({ message: "Failed to update application status" });
    }
};

export const previewApplicationById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID."
            });
        }

        const [application] = await db
            .select()
            .from(applications)
            .where(eq(applications.id, id))
            .limit(1);

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Application fetched successfully.",
            data: application
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch application."
        });
    }
};