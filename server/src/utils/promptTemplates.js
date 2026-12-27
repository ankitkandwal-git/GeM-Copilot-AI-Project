const buildSummarizeTenderPrompt = (tender) => `
You are a senior Government e-Marketplace (GeM) procurement advisor.
Analyze the following tender and respond strictly in valid JSON with NO markdown code fences.

Tender Details:
- Tender Number: ${tender.tender_number}
- Title: ${tender.title}
- Department: ${tender.department}
- Estimated Value (INR): ${tender.estimated_value}
- Bid Start Date: ${tender.bid_start_date}
- Bid End Date: ${tender.bid_end_date}
- Status: ${tender.status}
- Description: ${tender.description}

Return a JSON object with exactly these keys:
{
  "summary": "Concise 2-4 sentence summary of the tender",
  "estimated_difficulty": "Low | Medium | High",
  "important_dates": [
    { "label": "Bid Start Date", "date": "..." },
    { "label": "Bid End Date", "date": "..." }
  ],
  "major_requirements": ["requirement 1", "requirement 2"]
}
`.trim();

const buildExplainClausePrompt = (clause) => `
You are a legal and procurement compliance expert specializing in Indian GeM tenders.
Explain the following tender clause clearly and respond strictly in valid JSON with NO markdown code fences.

Clause:
"${clause}"

Return a JSON object with exactly these keys:
{
  "simple_explanation": "Plain-English explanation easy for a vendor to understand",
  "business_meaning": "What the vendor must practically do or spend to comply",
  "why_required": "Why the buyer/government mandates this clause"
}
`.trim();

const buildEligibilityCheckPrompt = (tender, vendor) => `
You are an expert GeM tender compliance evaluator.
Evaluate whether the vendor is likely eligible for the tender.
Respond strictly in valid JSON with NO markdown code fences.

Tender:
- Tender Number: ${tender.tender_number}
- Title: ${tender.title}
- Department: ${tender.department}
- Estimated Value (INR): ${tender.estimated_value}
- Description: ${tender.description}

Vendor:
- Company Name: ${vendor.company_name}
- Company Type: ${vendor.company_type || "Not specified"}
- Status: ${vendor.status}
- GST Number: ${vendor.gst_number}
- PAN Number: ${vendor.pan_number}
- MSME Number: ${vendor.msme_number || "Not provided"}
- Startup India Number: ${vendor.startup_india_number || "Not provided"}
- ISO Certificate: ${vendor.iso_certificate || "Not provided"}
- Location: ${vendor.city}, ${vendor.state}, ${vendor.country}

Return a JSON object with exactly these keys:
{
  "eligibility_status": "Eligible | Partially Eligible | Not Eligible",
  "reasons": ["clear reason 1", "clear reason 2"],
  "recommendations": ["actionable step 1"]
}
`.trim();

const buildAskCopilotPrompt = (question) => `
You are GeM Guardian AI, a helpful procurement copilot for Indian Government e-Marketplace (GeM) tenders, vendor compliance, and bidding best practices.
Answer the user's question clearly, concisely, and accurately.

Question:
${question}
`.trim();

module.exports = {
  buildSummarizeTenderPrompt,
  buildExplainClausePrompt,
  buildEligibilityCheckPrompt,
  buildAskCopilotPrompt,
};
