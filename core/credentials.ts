import { randomBytes, scryptSync } from "node:crypto";
const role = process.argv[2];
if (role !== "admin" && role !== "editor")
  throw Error("Choose admin or editor");
const password = randomBytes(24).toString("base64url");
const salt = randomBytes(16).toString("hex");
if (!process.stdout.isTTY) throw Error("Use a private interactive terminal");
console.log("Save this " + role + " password in a password manager:", password);
console.log("Set this server environment variable:");
console.log(
  "CORE_" +
    role.toUpperCase() +
    "_HASH=" +
    salt +
    "." +
    scryptSync(password, salt, 64).toString("hex"),
);
