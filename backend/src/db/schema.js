import {
    pgTable,
    serial,
    varchar,
    text,
    date,
    integer,
    timestamp,
    pgEnum,
} from "drizzle-orm/pg-core";

export const applicationTypeEnum = pgEnum("application_type", [
    "ID_CARD",
    "COLLEGE_ID",
]);

export const applications = pgTable("applications", {
    id: serial("id").primaryKey(),

    applicationType: applicationTypeEnum("application_type").notNull(),

    registrationNo: varchar("registration_no", { length: 50 }).notNull(),
    studentName: varchar("student_name", { length: 150 }).notNull(),
    fatherName: varchar("father_name", { length: 150 }).notNull(),

    dob: date("dob").notNull(),
    bloodGroup: varchar("blood_group", { length: 5 }).notNull(),
    gender: varchar("gender", { length: 20 }).notNull(),

    schoolDepartment: varchar("school_department", { length: 200 }).notNull(),
    programme: varchar("programme", { length: 150 }).notNull(),
    branch: varchar("branch", { length: 150 }).notNull(),

    admissionDate: date("admission_date").notNull(),
    validUpto: integer("valid_upto").notNull(),

    homeAddress: text("home_address").notNull(),

    mobileNumber: varchar("mobile_number", { length: 10 }).notNull(),
    fatherMobileNumber: varchar("father_mobile_number", { length: 10 }).notNull(),
    email: varchar("email", { length: 255 }).notNull(),

    status: text("status").notNull(),
    photoUrl: text("photo_url").notNull(),
    signatureUrl: text("signature_url").notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),
});