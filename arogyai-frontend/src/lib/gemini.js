function extractJson(rawText) {
  const fencedMatch = rawText.match(/```json\s*([\s\S]*?)```/i)
  const payload = fencedMatch?.[1] ?? rawText
  return JSON.parse(payload)
}

function createFallbackAnalysis(reports, reason = "") {
  const biomarkerHints = []
  const lowerText = reports
    .map((report) => `${report.name}\n${report.textContent}`)
    .join("\n")
    .toLowerCase()

  const addHint = (name, value, unit, normalRange, status, note) => {
    biomarkerHints.push({ name, value, unit, normalRange, status, note })
  }

  const findValue = (patterns) => {
    for (const pattern of patterns) {
      const match = lowerText.match(pattern)
      if (match?.[1]) {
        return match[1]
      }
    }
    return null
  }

  const bp = findValue([/blood pressure[^\d]*(\d{2,3}\/\d{2,3})/i, /bp[^\d]*(\d{2,3}\/\d{2,3})/i])
  if (bp) addHint("Blood Pressure", bp, "mmHg", "90-120 / 60-80", "warning", "Review blood pressure trends with a clinician.")

  const glucose = findValue([/glucose[^\d]*(\d{2,3}(?:\.\d+)?)/i, /fasting sugar[^\d]*(\d{2,3}(?:\.\d+)?)/i])
  if (glucose) addHint("Glucose", glucose, "mg/dL", "70-100", "warning", "Monitor glucose and keep diet/activity consistent.")

  const hba1c = findValue([/hba1c[^\d]*(\d(?:\.\d+)?)/i, /a1c[^\d]*(\d(?:\.\d+)?)/i])
  if (hba1c) addHint("HbA1c", hba1c, "%", "< 5.7", "warning", "Track HbA1c and follow up if it trends upward.")

  const ldl = findValue([/ldl[^\d]*(\d{2,3}(?:\.\d+)?)/i, /cholesterol[^\d]*(\d{2,3}(?:\.\d+)?)/i])
  if (ldl) addHint("LDL Cholesterol", ldl, "mg/dL", "< 100", "warning", "Reduce saturated fat and repeat lipid profiling as advised.")

  if (!biomarkerHints.length) {
    biomarkerHints.push({
      name: "General Health Review",
      value: "N/A",
      unit: "",
      normalRange: "N/A",
      status: "normal",
      note: "Upload text-rich reports for more detailed biomarker extraction.",
    })
  }

  const reportInsights = reports.map((report) => ({
    reportName: report.name,
    date: new Date(report.uploadedAt).toLocaleDateString(),
    summary: report.textContent?.slice(0, 240)?.trim()
      ? `${report.textContent.slice(0, 240).trim()}${report.textContent.length > 240 ? "..." : ""}`
      : "Uploaded report stored successfully. Full AI analysis is unavailable right now due to Gemini quota limits.",
  }))

  return {
    summary: {
      overview: reason
        ? `Gemini analysis is temporarily unavailable (${reason}). Showing a local fallback summary so your dashboard still works.`
        : "Gemini analysis is temporarily unavailable. Showing a local fallback summary so your dashboard still works.",
      criticalAlerts: 0,
    },
    biomarkers: biomarkerHints,
    recommendations: [
      "Review the uploaded reports with your healthcare provider.",
      "Keep uploading future reports so the dashboard can track changes over time.",
      "If symptoms worsen, seek medical attention promptly.",
    ],
    reportInsights,
    source: "local-fallback",
  }
}

function buildPrompt(reportPayload) {
  return `You are a clinical data extraction assistant.\nAnalyze the following patient reports and return strict JSON only with this exact schema:\n{\n  "summary": {\n    "overview": "string",\n    "criticalAlerts": number\n  },\n  "biomarkers": [\n    {\n      "name": "string",\n      "value": "string",\n      "unit": "string",\n      "normalRange": "string",\n      "status": "normal|warning|critical",\n      "note": "string"\n    }\n  ],\n  "recommendations": [\n    "string"\n  ],\n  "reportInsights": [\n    {\n      "reportName": "string",\n      "date": "string",\n      "summary": "string"\n    }\n  ]\n}\nRequirements:\n- Keep biomarker statuses medically reasonable based on the text.\n- recommendations must be concise and actionable.\n- reportInsights must include every report in input.\n- Never wrap response in markdown unless unavoidable.\n\nInput reports:\n${JSON.stringify(reportPayload, null, 2)}`
}

export async function analyzeReportsWithGemini(reports) {
  if (!reports.length) {
    return {
      summary: { overview: "No reports analyzed yet.", criticalAlerts: 0 },
      biomarkers: [],
      recommendations: [],
      reportInsights: [],
      source: "empty",
    }
  }

  const apiKey =
    import.meta.env.OPENROUTER_API_KEY ||
    import.meta.env.VITE_OPENROUTER_API_KEY ||
    import.meta.env.GEMINI_API_KEY ||
    import.meta.env.VITE_GEMINI_API_KEY
  if (!apiKey) {
    return createFallbackAnalysis(reports, "missing OpenRouter API key")
  }

  const payload = reports.map((report) => ({
    reportName: report.name,
    uploadedAt: report.uploadedAt,
    text: report.textContent,
  }))

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
          "HTTP-Referer": window.location.origin,
          "X-Title": "ArogyAI",
        },
        body: JSON.stringify({
          model: "google/gemini-2.0-flash-001",
          messages: [
            {
              role: "user",
              content: buildPrompt(payload),
            },
          ],
          temperature: 0.2,
        }),
      }
    )

    if (!response.ok) {
      if (response.status === 429) {
        return createFallbackAnalysis(reports, "quota limit reached")
      }

      const errorBody = await response.text()
      return createFallbackAnalysis(reports, `OpenRouter request failed (${response.status}): ${errorBody.slice(0, 120)}`)
    }

    const data = await response.json()
    const rawText = data?.choices?.[0]?.message?.content

    if (!rawText) {
      return createFallbackAnalysis(reports, "empty OpenRouter response")
    }

    try {
      return {
        ...extractJson(rawText),
        source: "openrouter",
      }
    } catch {
      return createFallbackAnalysis(reports, "invalid OpenRouter JSON response")
    }
  } catch (error) {
    const reason = error instanceof Error ? error.message : "network error"
    return createFallbackAnalysis(reports, reason)
  }
}
