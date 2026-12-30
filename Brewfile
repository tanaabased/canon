# model-template: Brewfile.mtpl.txt
# model-template-partials: []
# model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow

tap "oven-sh/bun", trusted: true

brew "curl"
brew "gh"
brew "git"
brew "jq"
brew "openssh"
brew "powershell"

# select the NODE major even when CI pins a specific release
node_file = File.join(__dir__, ".node-version")
if File.file?(node_file)
  major = File.read(node_file).strip.split(".").first
  raise "Expected a numeric Node major in .node-version" unless major&.match?(/\A[0-9]+\z/)
  brew "node@#{major}"
end

brew "oven-sh/bun/bun" if File.file?(File.join(__dir__, ".bun-version"))
