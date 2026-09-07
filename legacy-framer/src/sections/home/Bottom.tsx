import React, { Suspense } from "react";

/** Generated from the Framer section "Bottom".
 *  Renders to the same DOM as the original — the Suspense boundaries here are
 *  Framer's hydration markers, so removing them would break its runtime.
 *  Everything else is ordinary JSX: edit it like any other component. */
export default function Bottom() {
  return (
    <div className="framer-1mt50tr" data-framer-name="Bottom">
      <div className="framer-1a9rjuz">
        <div className="framer-1rgbraf" data-framer-name="FOOTER" style={{ willChange: "transform", opacity: "0", transform: "translateY(20px)" }}>
          <div className="framer-fj32q2" data-framer-name="Footer Container">
            <div data-framer-component-type="SVG" data-framer-name="Footer Icon" parentsize="0" _constraints="[object Object]" rotation="0" shadows="" className="framer-1shbwpn" aria-hidden="true" style={{ imageRendering: "pixelated", flexShrink: "0", fill: "rgba(0,0,0,1)", color: "rgba(0,0,0,1)" }}>
              <div className="svgContainer" style={{ width: "100%", height: "100%", aspectRatio: "inherit" }}>
                <svg style={{ width: "100%", height: "100%" }} viewBox="0 0 31 43">
                  <use href="#svg1786594349_4009" />
                </svg>
              </div>
            </div>
            <div className="framer-1ejbpuz" data-framer-name="Footer Text" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
              <p style={{ "--font-selector": "R0Y7UG9seVNhbnMtcmVndWxhcg==", "--framer-font-family": "\"PolySans\", \"PolySans Placeholder\", sans-serif", "--framer-font-size": "26.22px", "--framer-letter-spacing": "-0.03em", "--framer-text-alignment": "center" }} className="framer-text">
                <span data-text-fill="true" style={{ backgroundImage: "linear-gradient(6652deg, rgb(255, 255, 255) 0%, rgb(153, 153, 153) 100%)" }} className="framer-text">
                  {"itk.digital"}
                </span>
              </p>
            </div>
          </div>
          <div className="framer-1vzr9n2">
            <Suspense fallback={null}>
              <a as="a" className="framer-99b5xo framer-lux5qc" href="https://x.com/itkdigital" target="_blank">
                <div style={{ position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0" }} data-framer-background-image-wrapper="true">
                  <img decoding="async" loading="lazy" width="30" height="31" src="/assets/img/0008588b71e60748.svg" alt="x logo" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "contain" }} />
                </div>
              </a>
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
