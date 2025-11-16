import esbuild from "esbuild";

async function watchBuild() {
  const ctx = await esbuild.context({
    bundle: true,
    sourcemap: true,
    outdir: "dist",
    entryPoints: ["app/index.ts"],
    splitting: true,
    jsx: "automatic",
    format: "esm",
    chunkNames: "chunks/[name]-[hash]",
  });

  await ctx.watch();
  console.log("Watching for changes...");
}

watchBuild().catch(console.error);
