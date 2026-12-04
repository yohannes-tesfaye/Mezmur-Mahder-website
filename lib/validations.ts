import { z } from "zod";

export type ValidationMessages = {
  phoneRequired: string;
  phoneInvalid: string;
  courseRequired: string;
  nameRequired: string;
  emailInvalid: string;
  messageRequired: string;
  serverError: string;
};

export const VALIDATION_MESSAGES: Record<string, ValidationMessages> = {
  en: {
    phoneRequired: "Phone number is required.",
    phoneInvalid: "Please enter a valid phone number.",
    courseRequired: "Please select a course.",
    nameRequired: "Name is required.",
    emailInvalid: "Please enter a valid email.",
    messageRequired: "Message is required.",
    serverError: "Something went wrong. Please try again.",
  },
  // TODO-REVIEW: am messages are machine-written; native review needed.
  am: {
    phoneRequired: "ስልክ ቁጥር ያስፈልጋል።",
    phoneInvalid: "እባክዎ ትክክለኛ የስልክ ቁጥር ያስገቡ።",
    courseRequired: "እባክዎ ኮርስ ይምረጡ።",
    nameRequired: "ስም ያስፈልጋል።",
    emailInvalid: "እባክዎ ትክክለኛ ኢሜይል ያስገቡ።",
    messageRequired: "መልእክት ያስፈልጋል።",
    serverError: "የተሳሳተ ነገር ተከስቷል። እባክዎ እንደገና ይሞክሩ።",
  },
  // TODO-REVIEW: om messages are machine-written; native review needed.
  om: {
    phoneRequired: "Lakkoofsi bilbilaa barbaachisa.",
    phoneInvalid: "Maaloo lakkoofsa bilbilaa sirrii galchi.",
    courseRequired: "Maaloo koorsii filadhu.",
    nameRequired: "Maqaan barbaachisa.",
    emailInvalid: "Maaloo imeelii sirrii galchi.",
    messageRequired: "Ergaan barbaachisa.",
    serverError: "Wanti tokko dogoggore. Maaloo ammas yaali.",
  },
  // TODO-REVIEW: ti messages are machine-written; native review needed.
  ti: {
    phoneRequired: "ቁጽሪ ስልኪ ኣድላዪ እዩ።",
    phoneInvalid: "በጃኻ ቅኑዕ ቁጽሪ ስልኪ ኣእቱ።",
    courseRequired: "በጃኻ ኮርስ ምረጽ።",
    nameRequired: "ስም ኣድላዪ እዩ።",
    emailInvalid: "በጃኻ ቅኑዕ ኢመይል ኣእቱ።",
    messageRequired: "መልእኽቲ ኣድላዪ እዩ።",
    serverError: "ገለ ጌጋ ተፈጢሩ። በጃኻ እንደገና ፈትን።",
  },
};

export function getValidationMessages(locale?: string | null): ValidationMessages {
  return VALIDATION_MESSAGES[locale ?? "en"] ?? VALIDATION_MESSAGES.en;
}

export function createPhoneSchema(m: ValidationMessages = VALIDATION_MESSAGES.en) {
  return z
    .string()
    .trim()
    .min(7, m.phoneRequired)
    .regex(/^[+0-9\s()-]{7,}$/, m.phoneInvalid);
}

export function createBookingSchema(m: ValidationMessages = VALIDATION_MESSAGES.en) {
  return z.object({
    phone: createPhoneSchema(m),
    courseId: z.string().min(1, m.courseRequired),
    branchId: z.string().optional().or(z.literal("")),
  });
}

export function createCallbackSchema(m: ValidationMessages = VALIDATION_MESSAGES.en) {
  return z.object({
    name: z.string().trim().min(2, m.nameRequired),
    phone: createPhoneSchema(m),
    branchId: z.string().optional().or(z.literal("")),
  });
}

export function createMessageSchema(m: ValidationMessages = VALIDATION_MESSAGES.en) {
  return z.object({
    name: z.string().trim().min(2, m.nameRequired),
    phone: createPhoneSchema(m),
    email: z.string().trim().email(m.emailInvalid).optional().or(z.literal("")),
    subject: z.string().trim().optional().or(z.literal("")),
    body: z.string().trim().min(5, m.messageRequired),
    branchId: z.string().optional().or(z.literal("")),
  });
}

// English fallbacks keep server modules and existing imports working.
export const phoneSchema = createPhoneSchema();
export const bookingSchema = createBookingSchema();
export const callbackSchema = createCallbackSchema();
export const messageSchema = createMessageSchema();

export type BookingInput = z.infer<typeof bookingSchema>;
export type CallbackInput = z.infer<typeof callbackSchema>;
export type MessageInput = z.infer<typeof messageSchema>;
