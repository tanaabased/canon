#!/usr/bin/env bun
import { run } from '@tanaab/clikit';
import { command } from '../slug';

const SCRIPT_VERSION = '';
process.exitCode = await run({ name: 'slug', command, version: SCRIPT_VERSION });
