<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Pack a list without duplicates in PowerShell

The [PowerShell starter](https://github.com/tanaabased/clikit/blob/v0.1.0/starters/items.ps1) accepts an array through `-Item`. It replaces the comma-separated list in `TANAAB_ITEM` for one trip.

Use the isolated [Example Tests](https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml) runner. It puts the `clikit` starter on `PATH` as `packing-list.ps1`. Try `packing-list.ps1 -Usage` or `packing-list.ps1 -Help`.

## Testing

```powershell
# should pack each item once by default
$env:TANAAB_ITEM = 'boots,water bottle,boots'
$packed = packing-list.ps1
if ($packed -notmatch 'collected 2$') { throw $packed }
```

Pass an array and use `-Force` to keep two pairs of socks. An explicit `-Force:$false` turns the override back off.

```powershell
# should replace the list and keep both pairs
$env:TANAAB_ITEM = 'boots'
$packed = packing-list.ps1 -Item socks,socks -Force
if ($packed -notmatch 'collected 2$') { throw $packed }

# should drop repeats even when the environment allows them
$env:TANAAB_FORCE = '1'
$packed = packing-list.ps1 -Item socks,socks -Force:$false
if ($packed -notmatch 'collected 1$') { throw $packed }
```
