const { z } = require("zod");

const idParamSchema = z.object({
  id: z.coerce
    .number()
    .int("Bid ID must be an integer")
    .positive("Bid ID must be positive"),
});

const positiveIntSchema = (label) =>
  z.coerce
    .number({ invalid_type_error: `${label} must be a number` })
    .int(`${label} must be an integer`)
    .positive(`${label} must be greater than 0`);

const createBidSchema = z.object({
  body: z.object({
    tender_id: positiveIntSchema("tender_id"),
    vendor_id: positiveIntSchema("vendor_id"),
    quoted_amount: z.coerce
      .number({ invalid_type_error: "quoted_amount must be a number" })
      .positive("quoted_amount must be greater than 0"),
    delivery_days: positiveIntSchema("delivery_days"),
    technical_proposal: z
      .string()
      .trim()
      .min(10, "technical_proposal must be at least 10 characters"),
    financial_proposal: z
      .string()
      .trim()
      .min(10, "financial_proposal must be at least 10 characters"),
    remarks: z.string().trim().max(1000).optional(),
  }),
});

const updateBidSchema = z.object({
  params: idParamSchema,
  body: z
    .object({
      quoted_amount: z.coerce
        .number({ invalid_type_error: "quoted_amount must be a number" })
        .positive("quoted_amount must be greater than 0")
        .optional(),
      delivery_days: positiveIntSchema("delivery_days").optional(),
      technical_proposal: z
        .string()
        .trim()
        .min(10, "technical_proposal must be at least 10 characters")
        .optional(),
      financial_proposal: z
        .string()
        .trim()
        .min(10, "financial_proposal must be at least 10 characters")
        .optional(),
      remarks: z.string().trim().max(1000).optional(),
    })
    .refine(
      (data) => Object.keys(data).length > 0,
      "At least one field must be provided for update"
    ),
});

const bidIdSchema = z.object({
  params: idParamSchema,
});

module.exports = {
  createBidSchema,
  updateBidSchema,
  bidIdSchema,
};
