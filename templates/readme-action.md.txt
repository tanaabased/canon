## Usage

{% fill prerequisites, permissions and side effects followed by a copyable YAML workflow example with the published uses path, supported ref and required inputs. State the expected result. Check against action metadata, runtime and smoke workflow. %}
{% if the action declares inputs %}

## Inputs

| Name | Purpose | Required | Default | Example |
| --- | --- | --- | --- | --- |
{% fill one row per input in action.yml or action.yaml. Include effective defaults, mark absent defaults and escape pipes. Use safe examples for secrets. %}
{% endif %}
{% if the action declares outputs %}

## Outputs

| Name | Meaning | Example |
| --- | --- | --- |
{% fill one row per declared output with values verified against the runtime. Escape pipes. %}

{% fill a short YAML example using the actual step ID and output name in a later step %}
{% endif %}
{% if a second workflow demonstrates a different use %}

## Examples

{% fill a distinct working example from a supported workflow and explain when to choose it %}
{% endif %}
{% if trigger, checkout or runner limitations need explanation %}

## Caveats

{% fill limitations and workarounds verified against the action's implementation and tests. Put blocking prerequisites before the usage example. %}
{% endif %}
