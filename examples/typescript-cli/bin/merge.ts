#!/usr/bin/env bun
import { run } from '@tanaab/clikit';
import { cli } from '../merge';

process.exitCode = await run(cli);
