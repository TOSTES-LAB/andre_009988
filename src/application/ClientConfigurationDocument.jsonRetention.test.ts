import { expectResultValue } from "../../tests/support/expectResultValue.js";
import { HOST_PLATFORM } from "../platform/HostPlatform.js";
import { expect, it } from "vitest";

import {
  clientServerPath,
  parseClientConfiguration,
  serializeClientConfiguration,
  withClientServers,
  type ClientConfigurationFormat,
} from "./ClientConfigurationDocument.js";

const replaceLauncher = (source: string, format: ClientConfigurationFormat) => {
  const parsed = expectResultValue(parseClientConfiguration(source, format));
  const existing = parsed.servers.qorvex;
  if (typeof existing !== "object" || existing === null)
    throw new Error("fixture registration missing");
  const document = withClientServers(
    parsed,
    {
      ...parsed.servers,
      qorvex: { ...existing, command: "new-qorvex" },
    },
    HOST_PLATFORM.platform,
  );
  const result = serializeClientConfiguration(document, format, source, [
    clientServerPath(parsed, "qorvex"),
  ]);
  if (!result.ok) throw new Error("launcher replacement refused");
  return result.value;
};

it("retains every unedited token inside and outside a strict JSON launcher row", () => {
  const source = `{"metadata":{"opaque":9007199254740993},"mcpServers":{"peer":{"opaque":9007199254740993},"qorvex":{"command":"old-qorvex","metadata":{"opaque":9007199254740993,"nested":[{"number":1e+03,"negative":-0,"text":"\\u0061"}]}}}}`;
  expect(replaceLauncher(source, "fx")).toBe(
    source.replace('"old-qorvex"', '"new-qorvex"'),
  );
});

const sourceWithJsoncSyntax = `\uFEFF{/*root*/"metadata":{"opaque":9007199254740993,},"mcpServers":{"qorvex":{"command":"old-qorvex",// row\n"opaque":9007199254740993,"text":"/*literal*/",},},}`;

it("repairs JSONC for a strict client while retaining the opaque source tokens", () => {
  const output = replaceLauncher(sourceWithJsoncSyntax, "fx");
  expect(JSON.parse(output)).toEqual({
    metadata: { opaque: 9007199254740992 },
    mcpServers: {
      qorvex: {
        command: "new-qorvex",
        opaque: 9007199254740992,
        text: "/*literal*/",
      },
    },
  });
  expect(output.match(/9007199254740993/gu)).toHaveLength(2);
  expect(output).toContain('"/*literal*/"');
});

it("keeps the exact JSONC source outside the changed launcher value", () => {
  expect(replaceLauncher(sourceWithJsoncSyntax, "json")).toBe(
    sourceWithJsoncSyntax.replace('"old-qorvex"', '"new-qorvex"'),
  );
});

it("retains nested array tokens while changing siblings, shrinking and extending arrays", () => {
  const source = `{"mcpServers":{"qorvex":{"command":"qorvex","items":[{"opaque":9007199254740993,"label":"old"},2,3],"grow":[9007199254740993]}}}`;
  const parsed = expectResultValue(parseClientConfiguration(source, "json"));
  const result = serializeClientConfiguration(
    withClientServers(
      parsed,
      {
        qorvex: {
          command: "qorvex",
          items: [{ opaque: 9007199254740992, label: "new" }],
          grow: [9007199254740992, 4],
        },
      },
      HOST_PLATFORM.platform,
    ),
    "json",
    source,
    [clientServerPath(parsed, "qorvex")],
  );
  if (!result.ok) throw new Error("nested edit refused");
  expect(result.value.match(/9007199254740993/gu)).toHaveLength(2);
  expect(JSON.parse(result.value).mcpServers.qorvex).toMatchObject({
    items: [{ label: "new" }],
    grow: [9007199254740992, 4],
  });
});

it("retains source tokens when the caller supplies a whole edited document", () => {
  const source = `{"opaque":9007199254740993,"mcpServers":{"qorvex":{"command":"old"}}}`;
  const parsed = expectResultValue(parseClientConfiguration(source, "fx"));
  const result = serializeClientConfiguration(
    withClientServers(
      parsed,
      { qorvex: { command: "new" } },
      HOST_PLATFORM.platform,
    ),
    "fx",
    source,
  );
  if (!result.ok) throw new Error("whole document edit refused");
  expect(result.value).toContain("9007199254740993");
  expect(JSON.parse(result.value).mcpServers.qorvex.command).toBe("new");
});

it("removes all repeated nested fields without activating an earlier value", () => {
  const source = `{"mcpServers":{"qorvex":{"remove":1,"remove":2,"retain":9007199254740993,"command":"old"}}}`;
  const parsed = expectResultValue(parseClientConfiguration(source, "json"));
  const result = serializeClientConfiguration(
    withClientServers(
      parsed,
      {
        qorvex: {
          retain: 9007199254740992,
          command: "new",
          added: { enabled: true },
        },
      },
      HOST_PLATFORM.platform,
    ),
    "json",
    source,
    [clientServerPath(parsed, "qorvex")],
  );
  if (!result.ok) throw new Error("owned row edit refused");
  expect(result.value).not.toContain('"remove"');
  expect(result.value).toContain("9007199254740993");
  expect(JSON.parse(result.value).mcpServers.qorvex).toMatchObject({
    command: "new",
    added: { enabled: true },
  });
});

it("keeps native JSON separators valid across replaced and emptied collections", () => {
  const source = `{"mcpServers":{"qorvex":{"replace":{"old":1,},"empty":{"old":2,},"shrink":[1,2,],"clear":[3,4,],}}}`;
  const parsed = expectResultValue(parseClientConfiguration(source, "fx"));
  const qorvex = {
    replace: { replacement: true },
    empty: {},
    shrink: [5],
    clear: [],
  };
  const result = serializeClientConfiguration(
    withClientServers(parsed, { qorvex }, HOST_PLATFORM.platform),
    "fx",
    source,
    [clientServerPath(parsed, "qorvex")],
  );
  if (!result.ok) throw new Error("collection edit refused");
  expect(JSON.parse(result.value).mcpServers.qorvex).toEqual(qorvex);
});

const removeRea = (source: string, format: ClientConfigurationFormat) => {
  const parsed = expectResultValue(parseClientConfiguration(source, format));
  const { qorvex: _removed, ...servers } = parsed.servers;
  const result = serializeClientConfiguration(
    withClientServers(parsed, servers, HOST_PLATFORM.platform),
    format,
    source,
    [clientServerPath(parsed, "qorvex")],
  );
  if (!result.ok) throw new Error("registration removal refused");
  return result.value;
};

it.each([
  [
    "last",
    `{\n  "mcpServers": {\n    "other": {\n      "command": "foo"\n    },\n    "qorvex": {\n      "command": "qorvex"\n    }\n  },\n  "theme": "dark"\n}\n`,
    `{\n  "mcpServers": {\n    "other": {\n      "command": "foo"\n    }\n  },\n  "theme": "dark"\n}\n`,
  ],
  [
    "first",
    `{\n  "mcpServers": {\n    "qorvex": {\n      "command": "qorvex"\n    },\n    "other": {\n      "command": "foo"\n    }\n  }\n}\n`,
    `{\n  "mcpServers": {\n    "other": {\n      "command": "foo"\n    }\n  }\n}\n`,
  ],
  [
    "only",
    `{\n  "mcpServers": {\n    "qorvex": {\n      "command": "qorvex"\n    }\n  }\n}\n`,
    `{\n  "mcpServers": {}\n}\n`,
  ],
  [
    "only trailing-comma",
    `{"mcpServers":{\n  "qorvex":{},\n}}`,
    `{"mcpServers":{}}`,
  ],
  [
    "single-line",
    `{"mcpServers":{"other":{"command":"foo"}, "qorvex":{"command":"qorvex"}}}`,
    `{"mcpServers":{"other":{"command":"foo"}}}`,
  ],
] as const)(
  "removes the %s registration without leaving its indentation",
  (_position, source, expected) => {
    expect(removeRea(source, "json")).toBe(expected);
  },
);

it("keeps the source gap when a comment precedes the removed registration", () => {
  const source = `{\n  "mcpServers": {\n    "other": { "command": "foo" },\n    // QORVEX\n    "qorvex": { "command": "qorvex" }\n  }\n}\n`;
  const removed = removeRea(source, "json");
  expect(removed).toContain(`"other": { "command": "foo" }\n    // QORVEX\n`);
  expect(removed).not.toContain('"qorvex"');
  expect(
    expectResultValue(parseClientConfiguration(removed, "json")).servers,
  ).toEqual({ other: { command: "foo" } });
});

it("retains wide launcher metadata and updates only the last command", () => {
  const fields = Array.from(
    { length: 12000 },
    (_, index) => `"field${index}":1e+03`,
  ).join(",");
  const source = `{"mcpServers":{"qorvex":{"command":"shadow",${fields},"command":"old-qorvex"}}}`;
  expect(replaceLauncher(source, "fx")).toBe(
    source.replace('"old-qorvex"', '"new-qorvex"'),
  );
});

it.each(["object", "array"])(
  "retains unrelated source tokens across a wide %s child edit",
  (parent) => {
    const count = 131_072;
    const wrap = (values: number[]) =>
      parent === "object" ? { values } : [values];
    const original = JSON.stringify(wrap(Array<number>(count).fill(0)));
    const replacement = wrap(Array<number>(count).fill(1));
    const source = `{"opaque":9007199254740993,"mcpServers":{"qorvex":{"command":"qorvex","data":${original}}}}`;
    const parsed = expectResultValue(parseClientConfiguration(source, "json"));
    const edited = withClientServers(
      parsed,
      { qorvex: { command: "qorvex", data: replacement } },
      HOST_PLATFORM.platform,
    );
    const result = serializeClientConfiguration(edited, "json", source, [
      clientServerPath(parsed, "qorvex"),
    ]);
    expect(expectResultValue(result)).toBe(
      source.replace(original, JSON.stringify(replacement)),
    );
  },
);

it("repairs thousands of comments and trailing commas without rewriting numeric tokens", () => {
  const rows = Array.from({ length: 4096 }, () => "[/*note*/1e+03,]");
  const source = `{"mcpServers":{"qorvex":{"command":"old-qorvex","items":[${rows.join(",")},],},},}`;
  const output = replaceLauncher(source, "fx");
  expect(output).toBe(
    `{"mcpServers":{"qorvex":{"command":"new-qorvex","items":[${rows.map(() => "[ 1e+03]").join(",")}]}}}`,
  );
});

it.each(["", ',"keep":1e+03'])(
  "replaces a wide metadata object with retained suffix %s",
  (suffix) => {
    const old = Array.from(
      { length: 20000 },
      (_, i) => '"old' + i + '":0',
    ).join(",");
    const source =
      '{"mcpServers":{"qorvex":{"command":"qorvex","data":{' + old + suffix + "}}}}";
    const parsed = expectResultValue(parseClientConfiguration(source, "json"));
    const data = suffix ? { fresh: true, keep: 1000 } : { fresh: true };
    const edited = withClientServers(
      parsed,
      { qorvex: { command: "qorvex", data } },
      HOST_PLATFORM.platform,
    );
    const result = serializeClientConfiguration(edited, "json", source, [
      clientServerPath(parsed, "qorvex"),
    ]);
    expect(expectResultValue(result)).toBe(source.replace(old, '"fresh":true'));
  },
);
