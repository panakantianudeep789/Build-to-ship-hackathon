const { calculateRisk } = require('./riskEngine');

/**
 * DocShield Investigation Report Generator
 */
function generateInvestigationReport(caseData, documents, extractions, anomalies) {
  const risk = calculateRisk(anomalies);

  const topAnomalies = [...anomalies]
    .sort((a, b) => (b.impactScore || 0) - (a.impactScore || 0))
    .slice(0, 3);

  const executiveSummary = `DocShield automated cross-document verification performed multi-source analysis across ${documents.length} document(s) for case ${caseData.caseId} (${caseData.subjectName}). System identified ${anomalies.length} anomaly finding(s). Computed overall risk score is ${risk.riskScore}/100 (${risk.riskLevel} RISK). Primary risk factor is ${topAnomalies.length > 0 ? topAnomalies[0].title : 'no major inconsistencies detected'}.`;

  const recommendations = anomalies.map(anom => ({
    action: anom.recommendation || `Verify ${anom.title}`,
    priority: anom.severity === 'CRITICAL' || anom.severity === 'HIGH' ? 'CRITICAL' : 'HIGH',
    linkedAnomaly: anom.title
  }));

  if (recommendations.length === 0) {
    recommendations.push({
      action: "All documents appear consistent. Proceed with standard verification workflow.",
      priority: "LOW",
      linkedAnomaly: "None"
    });
  }

  // Construct timeline from documents & extractions
  const timeline = documents.map((doc, idx) => ({
    date: new Date(doc.createdAt).toISOString().split('T')[0],
    event: `Uploaded & Analyzed ${doc.documentType} (${doc.filename})`,
    sourceDoc: doc.filename,
    flagged: anomalies.some(a => a.sourceDocuments.some(s => s.filename === doc.filename))
  }));

  // Construct graph
  const nodes = [
    { id: "person-1", label: caseData.subjectName || "Subject", type: "PERSON", category: "person", data: { name: caseData.subjectName } }
  ];
  const edges = [];

  documents.forEach((doc, idx) => {
    const dId = `doc-${idx + 1}`;
    nodes.push({ id: dId, label: doc.filename, type: "DOCUMENT", category: "doc", data: { docType: doc.documentType } });
    edges.push({ source: "person-1", target: dId, label: "OWNS" });
  });

  return {
    caseId: caseData.caseId,
    subjectName: caseData.subjectName,
    caseType: caseData.caseType,
    summary: caseData.summary || executiveSummary,
    riskScore: risk.riskScore,
    riskLevel: risk.riskLevel,
    verificationStatus: risk.status,
    documentsAnalyzed: documents.length,
    anomaliesCount: anomalies.length,
    executiveSummary,
    anomaliesSummary: anomalies.map(a => ({
      title: a.title,
      severity: a.severity,
      confidence: a.confidence,
      explanation: a.description,
      sources: a.sourceDocuments.map(s => s.filename)
    })),
    recommendations,
    timeline,
    knowledgeGraph: { nodes, edges },
    generatedAt: new Date()
  };
}

module.exports = {
  generateInvestigationReport
};
