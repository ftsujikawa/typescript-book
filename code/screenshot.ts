async function main() {
  const { Codex } = await import("@openai/codex-sdk");
  const codex = new Codex();
  const thread = codex.startThread({ skipGitRepoCheck: true });
  const turn = await thread.run([
    { type: "text", text: `このスクリーンショットの UI レイアウトを分析し、起こりうるユーザビリティ問題（整列の不一致、余白の不統一、テキストの切り詰めなど）を見つけてください`},
    { type: "local_image", path: "./screenshot.png" },
  ]);
  console.log(turn.finalResponse);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
