const { z } = require("zod");

const positiveId = (label) =>
  z.coerce
    .number({ invalid_type_error: `${label} must be a number` })
    .int(`${label} must be an integer`)
    .positive(`${label} must be positive`);

const summarizeTenderSchema = z.object({
  body: z.object({
    tenderId: positiveId("tenderId"),
  }),
});

const explainClauseSchema = z.object({
  body: z.object({
    clause: z
      .string()
      .trim()
      .min(10, "Clause must be at least 10 characters")
      .max(5000, "Clause cannot exceed 5000 characters"),
  }),
});

const eligibilityCheckSchema = z.object({
  body: z.object({
    tenderId: positiveId("tenderId"),
    vendorId: positiveId("vendorId"),
  }),
});

const askSchema = z.object({
  body: z.object({
    question: z
      .string()
      .trim()
      .min(3, "Question must be at least 3 characters")
      .max(2000, "Question cannot exceed 2000 characters"),
  }),
});

module.exports = {
  summarizeTenderSchema,
  explainClauseSchema,
  eligibilityCheckSchema,
  askSchema,
};
