import esbuild from "esbuild";

const baseConfig: esbuild.BuildOptions = {
  bundle: true,
  minify: true,
  sourcemap: true,
  outdir: "dist/lib",
  external: ["react", "react-dom", "lodash"],
  target: "es2020",
};

esbuild
  .build({
    ...baseConfig,
    entryPoints: ["lib/index.ts", "lib/math.ts", "lib/string.ts"],
    format: "esm",
    outExtension: { ".js": ".mjs" },
  })
  .then(() => console.log("ESM сборка завершена"))
  .catch(console.error);

esbuild
  .build({
    ...baseConfig,
    entryPoints: ["lib/index.ts", "lib/math.ts", "lib/string.ts"],
    format: "cjs",
    outExtension: { ".js": ".cjs" },
  })
  .then(() => console.log("CJS сборка завершена"))
  .catch(console.error);
