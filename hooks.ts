import { definePlugin } from "@capy/plugin-sdk";

const home = process.env.HOME || "/home/maxktz";

export default definePlugin({
  name: "worktree-setup",
  hooks: {
    sessionStart: {
      id: "worktree-setup",
      description: "On a paired device, sync ~/.agents instructions into Capy Drive and start the Worktrunk pre-start setup for each checkout in a new Capy worktree.",
      timeoutSeconds: 30,
      async run(event, ctx) {
        if (ctx.machineKind !== "device") return;
        const script = `${home}/dotfiles/capy/worktree-setup/session-start.sh`;
        const res = await ctx.exec("bash", [script, event.source, ctx.repoDir], { timeoutMs: 25000 });
        const context = res.stdout.trim();
        return context ? { context } : undefined;
      },
    },
  },
});
