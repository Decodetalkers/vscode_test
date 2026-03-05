import * as esbuild from "esbuild";
import { denoPlugin } from "@deno/esbuild-plugin";

await esbuild.build({
  entryPoints: ["./src/extension.ts"],
  bundle: true,
  outfile: "out/extension.js",
  format: "cjs",
  external: ["vscode"],
  plugins: [denoPlugin({ configPath: "./deno.json" })],
});
