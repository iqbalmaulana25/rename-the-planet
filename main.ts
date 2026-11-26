// Rename the Planet
// Writes one funny planet rename to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Rename Mars 'The Landlord': red, dusty, charges rent in advance, and still hasn't fixed the heating after four billion years.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
