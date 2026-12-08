import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import {
  getOutboundUrlWithUtms,
  isApplyLink,
  persistUtms,
} from "./analytics.ts";

const APPLY_URL =
  "https://platform.laboratoria.la/apply/b2b-huanuco-ene-2027";

const memory = new Map<string, string>();

function installBrowser(search: string, storage: Storage = memoryStorage()) {
  globalThis.window = {
    location: {
      search,
      origin: "https://dominio-pendiente.example",
    },
  } as Window & typeof globalThis;
  globalThis.localStorage = storage;
}

function memoryStorage(): Storage {
  return {
    get length() {
      return memory.size;
    },
    clear() {
      memory.clear();
    },
    getItem(key: string) {
      return memory.has(key) ? memory.get(key)! : null;
    },
    key(index: number) {
      return [...memory.keys()][index] ?? null;
    },
    removeItem(key: string) {
      memory.delete(key);
    },
    setItem(key: string, value: string) {
      memory.set(key, value);
    },
  };
}

function blockedStorage(): Storage {
  const fail = () => {
    throw new Error("storage blocked");
  };
  return {
    get length() {
      return 0;
    },
    clear: fail,
    getItem: fail,
    key: fail,
    removeItem: fail,
    setItem: fail,
  };
}

afterEach(() => {
  memory.clear();
  delete (globalThis as { window?: unknown }).window;
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

describe("isApplyLink", () => {
  it("recognizes the Laboratoria apply form and Typeform", () => {
    assert.equal(isApplyLink(APPLY_URL), true);
    assert.equal(
      isApplyLink("https://laboratoria.typeform.com/to/abc"),
      true,
    );
    assert.equal(isApplyLink("https://laboratoria.la"), false);
  });
});

describe("UTM forwarding", () => {
  it("returns the original url when there is no browser", () => {
    assert.equal(getOutboundUrlWithUtms(APPLY_URL), APPLY_URL);
    assert.equal(getOutboundUrlWithUtms("#postular"), "#postular");
  });

  it("keeps the apply path and appends the campaign from the landing url", () => {
    installBrowser(
      "?utm_id=camp1&utm_source=facebook&utm_medium=cpc&utm_campaign=mujeres_tech_huanuco&utm_content=anuncio1&utm_term=beca",
    );

    const result = new URL(getOutboundUrlWithUtms(APPLY_URL));

    assert.equal(result.pathname, "/apply/b2b-huanuco-ene-2027");
    assert.equal(result.searchParams.get("utm_id"), "camp1");
    assert.equal(result.searchParams.get("utm_source"), "facebook");
    assert.equal(result.searchParams.get("utm_medium"), "cpc");
    assert.equal(result.searchParams.get("utm_campaign"), "mujeres_tech_huanuco");
    assert.equal(result.searchParams.get("utm_content"), "anuncio1");
    assert.equal(result.searchParams.get("utm_term"), "beca");
    assert.equal(memory.get("utm_source"), "facebook");
  });

  it("reapplies the saved campaign after the landing query string is gone", () => {
    installBrowser("?utm_source=facebook&utm_medium=cpc&utm_campaign=mujeres_tech_huanuco");
    persistUtms();

    installBrowser("");
    const result = new URL(getOutboundUrlWithUtms(APPLY_URL));

    assert.equal(result.searchParams.get("utm_source"), "facebook");
    assert.equal(result.searchParams.get("utm_medium"), "cpc");
    assert.equal(result.searchParams.get("utm_campaign"), "mujeres_tech_huanuco");
  });

  it("lets the latest visit replace the campaign it brings", () => {
    installBrowser("?utm_source=facebook&utm_content=anuncio1");
    persistUtms();

    installBrowser("?utm_source=linkedin&utm_medium=social");
    const result = new URL(getOutboundUrlWithUtms(APPLY_URL));

    assert.equal(result.searchParams.get("utm_source"), "linkedin");
    assert.equal(result.searchParams.get("utm_medium"), "social");
    assert.equal(result.searchParams.get("utm_content"), "anuncio1");
  });

  it("leaves an organic visit unchanged", () => {
    installBrowser("");

    assert.equal(getOutboundUrlWithUtms(APPLY_URL), APPLY_URL);
    assert.equal(getOutboundUrlWithUtms("#postular"), "#postular");
  });

  it("still forwards the current campaign when storage is blocked", () => {
    installBrowser(
      "?utm_source=facebook&utm_medium=cpc&utm_campaign=mujeres_tech_huanuco",
      blockedStorage(),
    );

    const result = new URL(getOutboundUrlWithUtms(APPLY_URL));

    assert.equal(result.pathname, "/apply/b2b-huanuco-ene-2027");
    assert.equal(result.searchParams.get("utm_source"), "facebook");
    assert.equal(result.searchParams.get("utm_medium"), "cpc");
    assert.equal(result.searchParams.get("utm_campaign"), "mujeres_tech_huanuco");
  });
});
