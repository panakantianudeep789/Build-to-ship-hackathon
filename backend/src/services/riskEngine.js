/**
 * DocShield Risk Calculation Engine
 */

function calculateRisk(anomalies = []) {
  if (!anomalies || anomalies.length === 0) {
    return {
      riskScore: 0,
      riskLevel: "LOW",
      status: "VERIFIED"
    };
  }

  let totalPoints = 0;

  anomalies.forEach(anom => {
    const sev = anom.severity || "LOW";
    const conf = anom.confidence || 0.9;
    let baseWeight = 5;

    if (sev === "CRITICAL") baseWeight = 40;
    else if (sev === "HIGH") baseWeight = 25;
    else if (sev === "MEDIUM") baseWeight = 15;
    else if (sev === "LOW") baseWeight = 5;

    totalPoints += Math.round(baseWeight * conf);
  });

  // Cap at 100
  const riskScore = Math.min(100, Math.max(0, totalPoints));

  let riskLevel = "LOW";
  let status = "VERIFIED";

  if (riskScore >= 80) {
    riskLevel = "CRITICAL";
    status = "HIGH RISK";
  } else if (riskScore >= 60) {
    riskLevel = "HIGH";
    status = "HIGH RISK";
  } else if (riskScore >= 30) {
    riskLevel = "MEDIUM";
    status = "REVIEW REQUIRED";
  } else {
    riskLevel = "LOW";
    status = "VERIFIED";
  }

  return {
    riskScore,
    riskLevel,
    status
  };
}

module.exports = {
  calculateRisk
};
