// PreToolUse hook for the pr-summary agent: allow only git diff/status/log.
// Exit code 2 blocks the command.

function isAllowed(command) {
  if (typeof command !== "string") return false;
  const cmd = command.trim();

  // No chaining, redirects, substitution, variables, escapes or extra lines.
  if (/[;&|<>`$()\\\r\n]/.test(cmd)) return false;
  // No brace expansion (HEAD@{1} and stash@{0} are still fine).
  if (/\{[^}]*(,|\.\.)[^}]*\}/.test(cmd)) return false;

  // Drop quotes so that "--out""put" is checked as --output.
  const plain = cmd.replace(/["']/g, "");
  if (!/^git (--no-pager )?(diff|status|log)( |$)/.test(plain)) return false;

  // --output writes files; --ext-diff and --textconv run other programs.
  // Git accepts abbreviated options, so match on prefixes.
  return !/(^|\s)--(ou|ext|textc)/.test(plain);
}

let input = "";
process.stdin.on("data", (chunk) => (input += chunk));
process.stdin.on("end", () => {
  let command;
  try {
    command = JSON.parse(input).tool_input.command;
  } catch {
    command = undefined;
  }
  if (!isAllowed(command)) {
    console.error(
      "Blocked: pr-summary may only run a single git diff, git status or git log command."
    );
    process.exit(2);
  }
});
