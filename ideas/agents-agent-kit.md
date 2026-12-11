# Agent Kit

`@tanaab/agent-kit` could let a workspace opt into individual Tanaab automations. An automation could ship its script and, when an agent needs instructions, the matching prompt. The workspace would choose what to enable, when it runs, and which local settings it uses. Agent System would continue to provide the general runtime for any organization.

EMORI, Smutlord, and Temenos already carry matching maintenance scripts and setup helpers. Their [update script](https://github.com/tanaabased/emori/blob/main/scripts/update-agent.sh) calls Agent System Install as one step of Tanaab’s update procedure. Try packaging that procedure first. Two workspaces should be able to adopt a shared fix by upgrading the kit, retain their own schedule and identity, and remove their copied scripts. Installing the kit alone should activate no automation.
