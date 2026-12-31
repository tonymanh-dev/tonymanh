"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// three.js is large, so it loads after the page text is already readable.
const BackgroundCubesGrid = dynamic(
  () =>
    import("@/components/ui/background-cubes-grid").then(
      (m) => m.BackgroundCubesGrid,
    ),
  { ssr: false },
);

function supportsWebGL() {
  const gl = document.createElement("canvas").getContext("webgl2");
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return gl !== null;
}

export default function HeroBackground() {
  const [enabled, setEnabled] = useState(false);

  // Without WebGL the page keeps its plain black background.
  useEffect(() => setEnabled(supportsWebGL()), []);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] overflow-hidden [mask-image:linear-gradient(black_60%,transparent)] sm:h-[760px]"
    >
      {enabled && (
        <BackgroundCubesGrid variant="perspective" backgroundColor="#000000" />
      )}
      <div className="absolute inset-0 bg-black/40 sm:bg-black/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_40%,rgba(0,0,0,0.75),transparent)]" />
    </div>
  );
}
