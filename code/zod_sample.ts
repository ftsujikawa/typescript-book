import { z } from "zod";
import { zodToJsonSchema } from "zod-to-json-schema";

const ReviewSchema = z.object({
  summary: z.string(),
  score: z.number().min(0).max(100),
  status: z.enum(["ok", "action_required"]),
  issues: z.array(
    z.object({
      file: z.string(),
      line: z.number().optional(),
      rule: z.string().optional(),
      suggestion: z.string().optional(),
      severity: z.enum(["error", "warning"]),
      description: z.string(),
    })
  ),
});

async function main() {
  const { Codex } = await import("@openai/codex-sdk");
  const codex = new Codex();
  const thread = codex.startThread({ skipGitRepoCheck: true });
  const turn = await thread.run(
    "現在のディレクトリ配下のTypeScriptファイルのエラー処理をレビューする。node_modulesは除外し、ファイルは変更しない。日本語で回答する。",
    { outputSchema: zodToJsonSchema(ReviewSchema, { target: "openAi" }) }
  );
  const review = ReviewSchema.parse(JSON.parse(turn.finalResponse));
  console.log(JSON.stringify(review, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
