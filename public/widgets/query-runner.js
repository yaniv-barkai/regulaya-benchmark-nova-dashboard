/**
 * Legacy “advanced filter” widget. Benchmark fixture.
 */

export function runAdvancedFilter(expression, context) {
  const scope = context || {};
  // eslint-disable-next-line no-eval
  return eval(expression);
}