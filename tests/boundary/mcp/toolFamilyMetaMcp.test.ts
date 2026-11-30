import { expect, it } from "vitest";

import { createApplicationMcpHarness } from "../../fixtures/applicationMcpHarness.js";
import { createTestBinarySession } from "../../fixtures/binarySession.js";
import { QORVEX_MCP_META_KEY } from "../../../src/contracts/toolContractTypes.js";
import { TOOL_FAMILY_DEFINITIONS } from "../../../src/contracts/toolFamilies.js";
import { TOOL_CONTRACTS } from "../../../src/contracts/toolContracts.js";
import { silentLogger } from "../../../src/logger.js";

it.each(["off", "compact"] as const)(
  "advertises each tool's selectable family with %s output schemas",
  async (outputProfile) => {
    const harness = await createApplicationMcpHarness({
      session: createTestBinarySession(() => {
        throw new Error("tools/list must not acquire a binary provider");
      }),
      serverOptions: {
        logger: silentLogger,
        environment: {
          ...process.env,
          QORVEX_MCP_INPUT_SCHEMA_PROFILE: "compact",
          QORVEX_MCP_OUTPUT_SCHEMA_PROFILE: outputProfile,
          QORVEX_MCP_TOOL_FAMILIES: undefined,
          QORVEX_MCP_TOOL_CATALOG_PROFILE: "full",
        },
      },
      clientIdentity: { name: "tool-family-meta", version: "1" },
    });
    const tools = (await harness.client.listTools()).tools;
    expect(tools).toHaveLength(TOOL_CONTRACTS.length);
    const advertised = Object.fromEntries(
      tools.map((tool) => [tool.name, tool._meta?.[QORVEX_MCP_META_KEY]]),
    );
    expect(advertised).toEqual(
      Object.fromEntries(
        TOOL_FAMILY_DEFINITIONS.flatMap(({ id, contracts }) =>
          contracts.map(({ name }) => [name, { family: id }]),
        ),
      ),
    );
  },
);
