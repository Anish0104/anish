/**
 * Checks for the "Ask about my work" box: questions it should answer (each
 * with a phrase the quotes must contain) and questions it should decline.
 * Run with: npx tsx scripts/ask-check.ts
 */
import { ask } from "../lib/ask";

const answerable: [string, string][] = [
  ["What did you build at Rutgers Health Hack?", "Cerevia"],
  ["What GPUs have you trained on?", "A100"],
  ["What is Margin's Hit@1?", "90"],
  ["Where do you study?", "Rutgers"],
  ["When do you graduate?", "2027"],
  ["What's your GPA?", "3.75"],
  ["What hackathons have you won?", "Place"],
  ["What is the BEHRT model's AUC?", "0.728"],
  ["How did you catch the label leak?", "same day"],
  ["Do you know PyTorch?", "PyTorch"],
  ["What did you do at the India Meteorological Department?", "Meteorological"],
  ["What courses did you TA?", "CS 2"],
  ["What does the agent evaluation platform do?", "agent"],
  ["What is Oxyflame?", "Oxyflame"],
  ["What certifications do you have?", "Databricks"],
  ["How can I contact you?", "@"],
  ["What vector databases have you used?", "Qdrant"],
  ["What research are you doing?", "transformer"],
  ["Tell me about conformal prediction", "conformal"],
  ["What did you do with spiking neural networks?", "spiking"],
];
const unanswerable = [
  "What is your salary expectation?",
  "Do you need visa sponsorship?",
  "What is your favorite movie?",
  "Have you used Kubernetes in production?",
  "What is the capital of France?",
  "Do you know Rust?",
  "How many years of Java experience do you have?",
  "Who won the World Cup?",
];

let pass = 0;
let total = 0;
for (const [q, phrase] of answerable) {
  total += 1;
  const r = ask(q);
  const ok = r.status === "answer" && r.quotes.some((x) => x.text.toLowerCase().includes(phrase.toLowerCase()));
  if (ok) pass += 1;
  console.log(`${ok ? "PASS" : "FAIL"}  answer   ${q}\n        ${r.status === "answer" ? r.quotes.map((x) => x.text.slice(0, 110)).join("\n        ") : `(declined: ${r.reason})`}`);
}
for (const q of unanswerable) {
  total += 1;
  const r = ask(q);
  const ok = r.status === "decline";
  if (ok) pass += 1;
  console.log(`${ok ? "PASS" : "FAIL"}  decline  ${q}${r.status === "answer" ? `\n        ${r.quotes[0].text.slice(0, 110)}` : ""}`);
}
console.log(`\n${pass}/${total} passed`);
