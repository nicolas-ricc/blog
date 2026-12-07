// Infra del blog en myxomatosis.xyz/blog/: un Worker de Cloudflare en la ruta
// myxomatosis.xyz/blog*, que corre antes que el custom domain del sitio
// personal en el apex.
//
//   scripts/node24.sh npx alchemy deploy --stage prod
//
// scripts/build-site.sh publica docs/ tal cual está commiteado (la salida de `hugo`, publishDir =
// "docs", baseURL ya en /blog/), copiado a .site/blog para que los assets
// queden bajo /blog/ igual que las URLs. No buildea con Hugo en el deploy: el
// markdown de algunos posts (p. ej. a-palabras-necias) no está en el repo, solo
// su HTML en docs/. Para publicar un post: `hugo`, commit de docs/, deploy.
import * as Alchemy from "alchemy";
import * as Cloudflare from "@alchemy.run/cloudflare";
import * as Effect from "effect/Effect";

const ZONE = "myxomatosis.xyz";

export default Alchemy.Stack(
  "blog",
  { providers: Cloudflare.providers(), state: Cloudflare.state() },
  Effect.gen(function* () {
    const site = yield* Cloudflare.Website.StaticSite("Blog", {
      command: "scripts/build-site.sh",
      outdir: ".site",
      memo: { include: ["docs/**"] },
      routes: [{ pattern: `${ZONE}/blog*`, zoneName: ZONE }],
      assets: { notFoundHandling: "404-page" },
    });

    return { url: site.url };
  }),
);
