import { describe, expect, it } from "vitest";
import {
  buildAcpEventPrompt,
  buildCronEventPrompt,
  buildExecEventPrompt,
  isAcpCompletionEvent,
} from "./heartbeat-events-filter.js";

describe("heartbeat event prompts", () => {
  it("builds user-relay cron prompt by default", () => {
    const prompt = buildCronEventPrompt(["Cron: rotate logs"]);
    expect(prompt).toContain("Please relay this reminder to the user");
  });

  it("builds internal-only cron prompt when delivery is disabled", () => {
    const prompt = buildCronEventPrompt(["Cron: rotate logs"], { deliverToUser: false });
    expect(prompt).toContain("Handle this reminder internally");
    expect(prompt).not.toContain("Please relay this reminder to the user");
  });

  it("builds internal-only exec prompt when delivery is disabled", () => {
    const prompt = buildExecEventPrompt({ deliverToUser: false });
    expect(prompt).toContain("Handle the result internally");
    expect(prompt).not.toContain("Please relay the command output to the user");
  });

  it("builds user-relay ACP prompt by default", () => {
    const prompt = buildAcpEventPrompt();
    expect(prompt).toContain("ACP child session");
    expect(prompt).toContain("Please relay the outcome to the user");
  });

  it("builds internal-only ACP prompt when delivery is disabled", () => {
    const prompt = buildAcpEventPrompt({ deliverToUser: false });
    expect(prompt).toContain("Handle the result internally");
    expect(prompt).not.toContain("Please relay the outcome to the user");
  });

  it("detects ACP completion events", () => {
    expect(isAcpCompletionEvent("codex run completed in 7s.")).toBe(true);
    expect(isAcpCompletionEvent("Codex Run Completed.")).toBe(true);
    expect(isAcpCompletionEvent("codex run failed: timeout")).toBe(true);
    expect(isAcpCompletionEvent("Started codex session")).toBe(false);
    expect(isAcpCompletionEvent("codex: working on task")).toBe(false);
  });
});
