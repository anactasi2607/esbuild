import esbuild from "esbuild";

esbuild
  .build({
    bundle: true,
    minify: true,
    treeShaking: true,
    sourcemap: true,
    outdir: "dist",
    entryPoints: ["app/index.ts"],
    splitting: true,
    jsx: "automatic",
    format: "esm",
    chunkNames: "chunks/[name]-[hash]",
  })
  .then(console.log)
  .catch(console.error);
