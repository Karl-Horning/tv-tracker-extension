// @vitest-environment jsdom

/**
 * @fileoverview Unit tests for the browser-specific CTA button logic.
 */

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { applyBrowserCta, detectBrowserTarget } from "./browser-cta.js";

const CHROME_MAC =
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
const EDGE_WIN =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Edg/120.0.2210.61";
const FIREFOX_WIN =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0";
const SAFARI_MAC =
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15";
const OPERA_WIN =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 OPR/106.0.0.0";
const VIVALDI_WIN =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Vivaldi/6.5";
const CHROME_ANDROID =
    "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36";
const SAFARI_IPHONE =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

describe("detectBrowserTarget", () => {
    it("recognises desktop Chrome", () => {
        expect(detectBrowserTarget(CHROME_MAC)).toBe("chrome");
    });

    it("recognises desktop Edge, not Chrome", () => {
        expect(detectBrowserTarget(EDGE_WIN)).toBe("edge");
    });

    it("recognises desktop Firefox", () => {
        expect(detectBrowserTarget(FIREFOX_WIN)).toBe("firefox");
    });

    it("returns null for Safari", () => {
        expect(detectBrowserTarget(SAFARI_MAC)).toBeNull();
    });

    it("returns null for Opera rather than mislabelling it Chrome", () => {
        expect(detectBrowserTarget(OPERA_WIN)).toBeNull();
    });

    it("returns null for Vivaldi rather than mislabelling it Chrome", () => {
        expect(detectBrowserTarget(VIVALDI_WIN)).toBeNull();
    });

    it("returns null for mobile Chrome, which can't install extensions", () => {
        expect(detectBrowserTarget(CHROME_ANDROID)).toBeNull();
    });

    it("returns null for mobile Safari", () => {
        expect(detectBrowserTarget(SAFARI_IPHONE)).toBeNull();
    });

    it("returns null for an empty user agent", () => {
        expect(detectBrowserTarget("")).toBeNull();
    });
});

describe("applyBrowserCta", () => {
    it("relabels the link and points it at the Chrome listing", () => {
        const link = document.createElement("a");
        link.textContent = "Get TV Tracker";
        link.setAttribute("href", "#store");

        applyBrowserCta(link, "chrome");

        expect(link.textContent).toBe("Add to Chrome");
        expect(link.getAttribute("href")).toContain("chromewebstore.google.com");
        expect(link.querySelector("svg.btn-icon")).not.toBeNull();
    });

    it("relabels the link and points it at the Edge listing", () => {
        const link = document.createElement("a");
        applyBrowserCta(link, "edge");

        expect(link.textContent).toBe("Add to Edge");
        expect(link.getAttribute("href")).toContain("microsoftedge.microsoft.com");
    });

    it("relabels the link and points it at the Firefox listing", () => {
        const link = document.createElement("a");
        applyBrowserCta(link, "firefox");

        expect(link.textContent).toBe("Add to Firefox");
        expect(link.getAttribute("href")).toContain("addons.mozilla.org");
    });

    it("leaves the link untouched when the target is null", () => {
        const link = document.createElement("a");
        link.textContent = "Get TV Tracker";
        link.setAttribute("href", "#store");

        applyBrowserCta(link, null);

        expect(link.textContent).toBe("Get TV Tracker");
        expect(link.getAttribute("href")).toBe("#store");
    });

    it("does nothing when the link is missing", () => {
        expect(() => applyBrowserCta(null, "chrome")).not.toThrow();
    });

    it("finds the real CTA button on the actual index.html page", () => {
        const html = readFileSync(
            resolve(import.meta.dirname, "../../index.html"),
            "utf-8",
        );
        const match = html.match(/<body>([\s\S]*?)<\/body>/i);
        document.body.innerHTML = match?.[1] ?? "";

        const link = document.querySelector(".hero-actions .btn-primary");
        expect(link).not.toBeNull();
    });
});
