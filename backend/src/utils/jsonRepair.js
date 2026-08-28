/**
 * Helper to safely extract and parse JSON from string output from AI models.
 */
function parseCleanJson(text) {
  if (typeof text !== 'string') return text;
  
  let cleaned = text.trim();
  
  // Strip markdown code fences if present
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(json)?\n?/, '').replace(/\n?```$/, '').trim();
  }
  
  // Find first { or [ and last } or ]
  const firstBrace = cleaned.search(/[\{\[]/);
  const lastBrace = cleaned.search(/[\}\]][^]*$/);
  
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace >= firstBrace) {
    cleaned = cleaned.substring(firstBrace, lastBrace + 1);
  }

  try {
    return JSON.parse(cleaned);
  } catch (err) {
    console.error("JSON parse error on text:", text.substring(0, 200), err);
    return null;
  }
}

module.exports = { parseCleanJson };
