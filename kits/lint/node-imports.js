import { isBuiltin } from 'node:module';

export default {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      prefix: 'Use node:{{name}} instead of {{name}}.',
      strict: 'Use node:assert/strict or import strict from node:assert.',
    },
  },
  create(context) {
    function check(source, strict = false) {
      const name = source?.value;
      if (typeof name !== 'string') return;
      if (name === 'assert' || name === 'node:assert') {
        if (!strict) return context.report({ node: source, messageId: 'strict' });
      }
      if (
        name.startsWith('node:') ||
        name.startsWith('_') ||
        name === 'bun' ||
        name.startsWith('bun:')
      )
        return;
      if (isBuiltin(name)) context.report({ node: source, messageId: 'prefix', data: { name } });
    }

    return {
      ImportDeclaration(node) {
        check(
          node.source,
          node.specifiers.length > 0 && node.specifiers.every((s) => s.imported?.name === 'strict'),
        );
      },
      ExportNamedDeclaration(node) {
        check(
          node.source,
          node.specifiers.length > 0 && node.specifiers.every((s) => s.local?.name === 'strict'),
        );
      },
      ExportAllDeclaration(node) {
        check(node.source);
      },
      ImportExpression(node) {
        check(node.source);
      },
      "CallExpression[callee.name='require']"(node) {
        const parent = node.parent;
        check(
          node.arguments[0],
          (parent.type === 'MemberExpression' && parent.property.name === 'strict') ||
            (parent.type === 'VariableDeclarator' &&
              parent.id.type === 'ObjectPattern' &&
              parent.id.properties.every((p) => p.key?.name === 'strict')),
        );
      },
    };
  },
};
