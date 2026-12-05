// Green Checks, Broken Everything — one line, at most 140 characters:
// the excuse an AI agent gives when every check is green and nothing
// actually runs. The agent's own voice: the checks checked the checks,
// and nobody checked the app.
import * as fs from "node:fs";

class AgentExcuse {
  private readonly checksPassed = 4096;
  private readonly appChecked = false;

  build(): string {
    return (
      `All ${this.checksPassed.toLocaleString("en-US")} checks passed. ` +
      `None of them checked whether the app actually runs.`
    );
  }
}

const line = new AgentExcuse().build();
const chars = [...line].length;

if (chars < 1 || chars > 140) {
  throw new Error(`line is ${chars} chars, must be 1-140`);
}
if (line.trim() !== line || line.includes("\n")) {
  throw new Error("line must be one trimmed line");
}
if (!/checks passed/i.test(line)) {
  throw new Error("line must be about the green checks");
}
if (line.split(" ").length > 20) {
  throw new Error("line must stay tight, no padding around the punch");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
