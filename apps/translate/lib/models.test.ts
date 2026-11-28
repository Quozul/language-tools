import { describe, expect, it } from "vitest";
import { LANGUAGES } from "./languages";
import {
  familySupports,
  MODEL_FAMILIES,
  modelDisplayName,
  resolveFamily,
} from "./models";

describe("modelDisplayName", () => {
  it("combines the family name with the quality preset", () => {
    expect(modelDisplayName("milmmt", "balanced")).toBe("MiLMMT (Balanced)");
    expect(modelDisplayName("hy-mt2", "turbo")).toBe("Hy-MT2 (Turbo)");
    expect(modelDisplayName("milmmt", "quality")).toBe("MiLMMT (Quality)");
    expect(modelDisplayName("translategemma", "quality")).toBe(
      "TranslateGemma (Quality)",
    );
  });

  it("falls back to the family name when the preset is unknown", () => {
    expect(modelDisplayName("milmmt")).toBe("MiLMMT");
    expect(modelDisplayName("milmmt", null)).toBe("MiLMMT");
  });

  it("returns null for families this build does not know", () => {
    expect(modelDisplayName(null)).toBeNull();
    expect(modelDisplayName("", "balanced")).toBeNull();
    expect(modelDisplayName("gpt-9", "balanced")).toBeNull();
  });

  it("covers every configured family and preset", () => {
    for (const family of MODEL_FAMILIES) {
      expect(modelDisplayName(family.id, "balanced")).toBe(
        `${family.name} (Balanced)`,
      );
    }
  });
});

describe("TranslateGemma family", () => {
  const found = MODEL_FAMILIES.find((entry) => entry.id === "translategemma");

  function translategemma() {
    if (!found) throw new Error("TranslateGemma family is missing");
    return found;
  }

  it("requires an explicit source", () => {
    expect(translategemma().sourcePolicy).toBe("required");
  });

  it("names an explicit source and covers its own language list only", () => {
    expect(familySupports(translategemma(), "en", "uk")).toBe(true);
    expect(familySupports(translategemma(), null, "uk")).toBe(false);
    const unsupported = LANGUAGES.map((language) => language.code).filter(
      (code) => !familySupports(translategemma(), "en", code),
    );
    expect(unsupported).toContain("yue");
    expect(unsupported).toContain("sq");
  });

  it("only serves pairs that no earlier family can", () => {
    expect(resolveFamily("translategemma", "uk", "fr")?.id).toBe(
      "translategemma",
    );
    expect(resolveFamily("translategemma", "en", "yue")?.id).toBe("milmmt");
    expect(resolveFamily("translategemma", null, "uk")?.id).toBe("hy-mt3");
  });
});

describe("Hy-MT3 family", () => {
  const found = MODEL_FAMILIES.find((entry) => entry.id === "hy-mt3");

  it("is an auto-detect family that precedes Hy-MT2 in fallback order", () => {
    expect(found?.sourcePolicy).toBe("automatic");
    expect(
      MODEL_FAMILIES.map((entry) => entry.id).indexOf("hy-mt3"),
    ).toBeLessThan(MODEL_FAMILIES.map((entry) => entry.id).indexOf("hy-mt2"));
  });

  it("covers every catalog language except the generic Norwegian code", () => {
    const languages: readonly string[] = found?.languages ?? [];
    const unsupported = LANGUAGES.map((language) => language.code).filter(
      (code) => !languages.includes(code),
    );
    expect(unsupported).toEqual(["no"]);
  });

  it("serves auto-detected requests before Hy-MT2", () => {
    expect(resolveFamily("milmmt", null, "fr")?.id).toBe("hy-mt3");
  });
});

describe("resolveFamily with a selected automatic family", () => {
  it("honours the selection and strips the source when the target is supported", () => {
    expect(resolveFamily("hy-mt2", "en", "fr")?.id).toBe("hy-mt2");
    expect(resolveFamily("hy-mt2", "es", "fr")?.id).toBe("hy-mt2");
    expect(resolveFamily("hy-mt3", "en", "fr")?.id).toBe("hy-mt3");
  });

  it("still falls back when the target is unsupported", () => {
    expect(resolveFamily("hy-mt2", "en", "bg")?.id).toBe("milmmt");
  });
});
