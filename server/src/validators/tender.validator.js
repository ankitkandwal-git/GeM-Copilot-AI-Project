const { z } = require("zod");

const idParamSchema = z.object({
  id: z.coerce.number().int("Tender ID must be an integer").positive("Tender ID must be positive"),
});

const dateSchema = z.string().refine((val) => !Number.isNaN(Date.parse(val)), {
  message: "Invalid date format (use ISO 8601 date string)",
});

const createTenderSchema = z.object({
  body: z
    .object({
      title: z
        .string()
        .trim()
        .min(3, "Title must be at least 3 characters")
        .max(255, "Title cannot exceed 255 characters"),
      description: z
        .string()
        .trim()
        .min(10, "Description must be at least 10 characters"),
      department: z
        .string()
        .trim()
        .min(2, "Department must be at least 2 characters")
        .max(150, "Department cannot exceed 150 characters"),
      estimated_value: z.coerce
        .number({ invalid_type_error: "Estimated value must be a number" })
        .positive("Estimated value must be greater than 0"),
      bid_start_date: dateSchema,
      bid_end_date: dateSchema,
    })
    .refine(
      (data) => new Date(data.bid_end_date) > new Date(data.bid_start_date),
      {
        message: "bid_end_date must be after bid_start_date",
        path: ["bid_end_date"],
      }
    ),
});

const updateTenderSchema = z.object({
  params: idParamSchema,
  body: z
    .object({
      title: z
        .string()
        .trim()
        .min(3, "Title must be at least 3 characters")
        .max(255, "Title cannot exceed 255 characters")
        .optional(),
      description: z
        .string()
        .trim()
        .min(10, "Description must be at least 10 characters")
        .optional(),
      department: z
        .string()
        .trim()
        .min(2, "Department must be at least 2 characters")
        .max(150, "Department cannot exceed 150 characters")
        .optional(),
      estimated_value: z.coerce
        .number({ invalid_type_error: "Estimated value must be a number" })
        .positive("Estimated value must be greater than 0")
        .optional(),
      bid_start_date: dateSchema.optional(),
      bid_end_date: dateSchema.optional(),
    })
    .refine(
      (data) => Object.keys(data).length > 0,
      "At least one field must be provided for update"
    )
    .refine(
      (data) => {
        if (data.bid_start_date && data.bid_end_date) {
          return new Date(data.bid_end_date) > new Date(data.bid_start_date);
        }
        return true;
      },
      {
        message: "bid_end_date must be after bid_start_date",
        path: ["bid_end_date"],
      }
    ),
});

const tenderIdSchema = z.object({
  params: idParamSchema,
});

module.exports = {
  createTenderSchema,
  updateTenderSchema,
  tenderIdSchema,
};
