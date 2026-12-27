const { z } = require("zod");

const GST_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;
const PINCODE_REGEX = /^[1-9][0-9]{5}$/;

const idParamSchema = z.object({
  id: z.coerce
    .number()
    .int("Vendor ID must be an integer")
    .positive("Vendor ID must be positive"),
});

const vendorFields = {
  company_name: z
    .string()
    .trim()
    .min(2, "Company name must be at least 2 characters")
    .max(255, "Company name cannot exceed 255 characters"),
  company_type: z
    .string()
    .trim()
    .min(2, "Company type must be at least 2 characters")
    .max(100, "Company type cannot exceed 100 characters")
    .optional(),
  gst_number: z
    .string()
    .trim()
    .toUpperCase()
    .regex(GST_REGEX, "Invalid GST number format (15 characters)"),
  pan_number: z
    .string()
    .trim()
    .toUpperCase()
    .regex(PAN_REGEX, "Invalid PAN number format (e.g. ABCDE1234F)"),
  msme_number: z.string().trim().max(50).optional(),
  startup_india_number: z.string().trim().max(50).optional(),
  iso_certificate: z.string().trim().max(100).optional(),
  email: z.string().trim().email("Invalid email address").toLowerCase(),
  phone: z
    .string()
    .trim()
    .regex(PHONE_REGEX, "Invalid 10-digit Indian phone number"),
  website: z
    .string()
    .trim()
    .url("Invalid website URL")
    .max(255)
    .optional()
    .or(z.literal("")),
  address: z
    .string()
    .trim()
    .min(5, "Address must be at least 5 characters")
    .max(500, "Address cannot exceed 500 characters"),
  city: z.string().trim().min(2).max(100),
  state: z.string().trim().min(2).max(100),
  country: z.string().trim().min(2).max(100).default("India"),
  pincode: z
    .string()
    .trim()
    .regex(PINCODE_REGEX, "Invalid 6-digit Indian pincode"),
  contact_person: z
    .string()
    .trim()
    .min(2, "Contact person must be at least 2 characters")
    .max(150),
};

const createVendorSchema = z.object({
  body: z.object(vendorFields),
});

const updateVendorSchema = z.object({
  params: idParamSchema,
  body: z
    .object({
      company_name: vendorFields.company_name.optional(),
      company_type: vendorFields.company_type,
      gst_number: vendorFields.gst_number.optional(),
      pan_number: vendorFields.pan_number.optional(),
      msme_number: vendorFields.msme_number,
      startup_india_number: vendorFields.startup_india_number,
      iso_certificate: vendorFields.iso_certificate,
      email: vendorFields.email.optional(),
      phone: vendorFields.phone.optional(),
      website: vendorFields.website,
      address: vendorFields.address.optional(),
      city: vendorFields.city.optional(),
      state: vendorFields.state.optional(),
      country: z.string().trim().min(2).max(100).optional(),
      pincode: vendorFields.pincode.optional(),
      contact_person: vendorFields.contact_person.optional(),
    })
    .refine(
      (data) => Object.keys(data).length > 0,
      "At least one field must be provided for update"
    ),
});

const vendorIdSchema = z.object({
  params: idParamSchema,
});

module.exports = {
  createVendorSchema,
  updateVendorSchema,
  vendorIdSchema,
};
