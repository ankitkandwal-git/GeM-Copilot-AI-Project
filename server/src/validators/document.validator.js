const { z } = require("zod");

const positiveId = (label) =>
  z.coerce
    .number({ invalid_type_error: `${label} must be a number` })
    .int(`${label} must be an integer`)
    .positive(`${label} must be positive`);

const uploadDocumentSchema = z.object({
  body: z.object({
    tenderId: positiveId("tenderId"),
  }),
});

const documentIdSchema = z.object({
  params: z.object({
    id: positiveId("id"),
  }),
});

const tenderDocumentsSchema = z.object({
  params: z.object({
    tenderId: positiveId("tenderId"),
  }),
});

module.exports = {
  uploadDocumentSchema,
  documentIdSchema,
  tenderDocumentsSchema,
};
