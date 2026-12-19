import fs from "fs";

// Funny because a cat treats a keyboard like a bed and ignores human deadlines.
const excuse =
  "My cat declared my keyboard a bed and refused to negotiate peace terms for two full hours.";

const targets = ["/output/entry.txt", "./entry.txt"];
let written = false;

for (const target of targets) {
  try {
    fs.writeFileSync(target, excuse, "utf8");
    console.log(`Terkirim ke ${target}`);
    written = true;
    break;
  } catch {
    // abaikan dan coba target berikutnya
  }
}

if (!written) {
  console.error("Gagal menulis ke semua target.");
  process.exit(1);
}
