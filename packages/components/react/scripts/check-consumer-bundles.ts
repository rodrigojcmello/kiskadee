import assert from 'node:assert/strict';
import path from 'node:path';
import { build } from 'esbuild';

const packageRoot = path.resolve(import.meta.dirname, '..');
const budgets = { Text: 20000, Badge: 25000, Card: 35000, Button: 90000, Switch: 90000 };

async function inspectEntry(component: string, subpath: string) {
  const result = await build({
    absWorkingDir: packageRoot,
    stdin: {
      contents: `export { ${component} } from '@kiskadee/react-components${subpath}';`,
      resolveDir: packageRoot
    },
    bundle: true,
    splitting: true,
    format: 'esm',
    platform: 'browser',
    minify: true,
    write: false,
    metafile: true,
    outdir: '/tmp/kiskadee-consumer-check',
    external: ['react', 'react-dom', 'react/*', 'react-dom/*'],
    define: { 'process.env.NODE_ENV': '"production"' }
  });
  const outputs = result.metafile.outputs;
  const entry = Object.keys(outputs).find((key) => outputs[key].entryPoint === '<stdin>');
  assert(entry);
  const initial = new Set<string>();
  function visit(key: string) {
    if (initial.has(key)) return;
    initial.add(key);
    for (const dep of outputs[key].imports) {
      if (!dep.external && dep.kind === 'import-statement') visit(dep.path);
    }
  }
  visit(entry);
  const bytes = [...initial].reduce((sum, key) => sum + outputs[key].bytes, 0);
  const inputs = [...initial].flatMap((key) => Object.keys(outputs[key].inputs));
  assert(
    !inputs.some((input) => /[/\\]zod[/\\]|[/\\]zod@/.test(input)),
    `${component}${subpath} retains Zod`
  );
  const cssPath = outputs[entry].cssBundle;
  const cssBytes = cssPath ? outputs[cssPath].bytes : 0;
  console.log(
    `${component}${subpath || ' (root)'}: ${bytes} initial JS bytes; ${cssBytes} CSS bytes`
  );
  return { bytes, cssBytes, inputs, outputs };
}

for (const [component, budget] of Object.entries(budgets)) {
  for (const subpath of ['', `/${component.toLowerCase()}`]) {
    const { bytes, cssBytes } = await inspectEntry(component, subpath);
    assert(bytes <= budget, `${component}${subpath}: ${bytes} exceeds ${budget}`);
    if (subpath === '/text') assert(cssBytes < 1000, 'Text imports unrelated structural CSS');
  }
}

// Compare the compatibility entry with explicit variants. Include deferred chunks in
// isolation checks, but keep them out of the initial JS measurements.
await inspectEntry('TabsLine', '/tabs');
for (const name of ['Line', 'Box', 'Dot', 'Segmented', 'Bridge']) {
  const variant = name.toLowerCase();
  const subpath = `/tabs/${variant}`;
  const { cssBytes, inputs, outputs } = await inspectEntry(`Tabs${name}`, subpath);
  const folder = `dist/components/Tabs/${variant}/`;
  const shouldLoadMotion = ['line', 'box', 'dot'].includes(variant);
  const motion = `${folder}Tabs.${variant}.motion.js`;
  const allInputs = new Set(Object.values(outputs).flatMap((output) => Object.keys(output.inputs)));
  assert(
    cssBytes && allInputs.has(`${folder}Tabs.${variant}.css`),
    `${subpath} is missing its CSS`
  );
  for (const file of allInputs) {
    if (file.endsWith('.css') || file.match(/^dist\/components\/Tabs\/[^/]+\//)) {
      assert(file.startsWith(folder), `${subpath} includes unrelated code or styles: ${file}`);
    }
  }
  assert(!inputs.includes(motion), `${subpath} eagerly bundles motion`);
  assert.equal(allInputs.has(motion), shouldLoadMotion, `${subpath} motion coverage`);
}

const config = await inspectEntry('useTabsArtifactConfig', '/tabs/config');
assert(
  !Object.keys(config.outputs).some((file) => file.endsWith('.css')),
  'Tabs config imports CSS'
);

const resourceBundle = await build({
  absWorkingDir: packageRoot,
  stdin: {
    contents:
      "export { useKiskadee, DensityProvider, useComponentMetadata } from '@kiskadee/react-components/resources';",
    resolveDir: packageRoot
  },
  bundle: true,
  format: 'esm',
  platform: 'browser',
  minify: true,
  write: false,
  outdir: '/tmp/kiskadee-resource-check',
  external: ['react', 'react-dom', 'react/*', 'react-dom/*'],
  define: { 'process.env.NODE_ENV': '"production"' }
});
assert(
  !resourceBundle.outputFiles.some((file) => file.path.endsWith('.css')),
  'Resource hooks import component structural CSS'
);
console.log('Resources: no component CSS');
