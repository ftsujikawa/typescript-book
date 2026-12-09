async function diagnoseCI() {
    const { Codex } = await import("@openai/codex-sdk");
    const codex = new Codex();
    const thread = codex.startThread({ skipGitRepoCheck: true });
    const { events } = await thread.runStreamed("プロジェクト内の全てのTypwScriptファイルをレビューし、潜在的なany型の乱用を見つけよ");
    let completedSteps = 0;
    for await (const event of events) {
        if (event.type === "item.completed") {
            completedSteps++;
            console.log(`[ステップ　${completedSteps}] 完了:`, event.item);
        } else if (event.type === "turn.completed") {
            console.log(`\n実行完了、合計　${completedSteps} ステップ`);
            console.log("Token 使用量:", event.usage);
        }
    }
}
diagnoseCI().catch(console.error);
