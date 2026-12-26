import * as fs from "node:fs/promises"

const distFiles = await fs.readdir("./")
for (const file of distFiles) (async () => {
  if (!file.endsWith(".json")) return
  let json = await fs.readFile('./' + file)
  const data = JSON.parse(json)
  data["replace all confirm"] = "Replace {matches} matches in {files} files?"
  // data["terminal_required_message_for_lsp"] = "Terminal not installed. Please install Terminal first to use LSP servers."
  // data["shift click selection"] = "Shift + tap/click selection"
  await fs.writeFile('./' + file, JSON.stringify(data, null, '\t') + "\n")
})()

