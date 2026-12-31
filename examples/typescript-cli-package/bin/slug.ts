#!/usr/bin/env bun
import { main } from '../slug';

const SCRIPT_VERSION = '';

try {
  console.log(main(process.argv.slice(2), SCRIPT_VERSION));
} catch (error) {
  console.error('error', error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
