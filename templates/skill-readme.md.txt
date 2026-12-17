# {% fill the display name from SKILL.md %}

{% fill what the skill delivers, what it needs and whether it changes anything.
Link the guide when readers can also do the work manually. %}

{% if the advisor offers contributor guide adoption %}
Install the skill to add a contributor guide or request a refresh of a Canon-managed copy. An unmarked guide stays under repository control until you approve its replacement after reviewing the diff. Invoking the skill from GitHub doesn't support either action. Anyone can follow an existing guide through the repository's `CONTRIBUTING.md` or `AGENTS.md` without Canon.
{% endif %}

## Usage

{% fill how to invoke the skill in Codex and OpenClaw. Separate the hosts only when the instructions differ. %}

```text
Use ${% fill the complete public name from SKILL.md %} to {% fill a realistic request, preferably read-only or a preview %}.
```

{% fill what the caller should expect to see %}

See {% fill a Markdown link labeled “supported modes” pointing to ./SKILL.md#modes beside the completed README %}.

{% if a task can run from readable GitHub source %}
## From GitHub

{% fill the inputs the agent must read and any limits on tools, access or credentials %}

```text
Read {% fill the full GitHub URL for SKILL.md %} and the linked files needed for this request.
If you can't read them, tell me what's missing.
{% fill a request the agent can complete from those files %}
```
{% endif %}
