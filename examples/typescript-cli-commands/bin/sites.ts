#!/usr/bin/env bun
import { run } from '@tanaab/clikit';
import { cli } from '../sites';

process.exitCode = await run(cli);
