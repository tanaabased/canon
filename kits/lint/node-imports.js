import { isBuiltin } from 'node:module';

function usesStrictOnly(node) {
  const parent = node.parent;
  if (parent.type === 'MemberExpression') {
    return parent.object === node && !parent.computed && parent.property.name === 'strict';
  }
  return (
    parent.type === 'VariableDeclarator' &&
    parent.id.type === 'ObjectPattern' &&
    parent.id.properties.length > 0 &&
    parent.id.properties.every((property) => !property.computed && property.key?.name === 'strict')
  );
}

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
        const expression = node.parent;
        check(node.source, expression.type === 'AwaitExpression' && usesStrictOnly(expression));
      },
      "CallExpression[callee.name='require']"(node) {
        check(node.arguments[0], usesStrictOnly(node));
      },
    };
  },
};
