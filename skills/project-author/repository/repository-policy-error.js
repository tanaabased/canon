/** error carrying a recoverable repository-policy report. */
export class RepositoryPolicyError extends Error {
  constructor(message, options = {}) {
    super(message);
    this.name = 'RepositoryPolicyError';
    this.report = options.report ?? null;
    this.step = options.step ?? null;
  }
}
