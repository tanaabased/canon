# {{ display_name }}

{{ outcome_and_requirements }}

<!-- State what the skill delivers, what it needs and whether it can change anything.
     Link the guide here when readers can also do the work manually. -->

## Usage

<!-- Give a pasteable request with the full public name and a realistic target.
     Prefer a read-only example or preview when supported. Describe how to use it
     in Codex and OpenClaw together unless the actual instructions differ. -->

```text
Use ${{ skill_id }} to {{ example_request }}.
```

{{ expected_result }}

See [supported modes](./SKILL.md#modes).

## From GitHub

<!-- Optional. Only include a task that can work from readable source files.
     Give the full SKILL.md URL and identify the inputs the agent needs to read.
     For skills requiring installed tools or credentials, describe the limitation. -->

```text
Read {{ skill_url }} and the linked files needed for this request.
If you can't read them, tell me what's missing.
{{ remote_request }}
```
