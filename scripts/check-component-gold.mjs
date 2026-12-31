import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const inventory = 'docs/definitions/component-audit/approvals.json';

function git(...args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
}

function nonempty(value) {
  return typeof value === 'string' && value.trim() !== '';
}

function validPath(path) {
  return (
    nonempty(path) &&
    !/[\\?*[\]]/.test(path) &&
    path.split('/').every((part) => part && part !== '.' && part !== '..')
  );
}

function byCriterion({ reviews }) {
  if (!Array.isArray(reviews)) throw new Error(`Missing reviews array in ${inventory}`);
  const entries = new Map();
  for (const review of reviews) {
    const {
      preset,
      segment,
      component,
      dimension,
      criteria,
      status,
      paths,
      reviewer,
      date,
      evidence
    } = review;
    const scope = [preset, segment, component, dimension];
    if (
      ![...scope, reviewer, date, evidence].every(nonempty) ||
      !['technical', 'visual', 'coverage', 'showcase'].includes(dimension) ||
      !['gold', 'inReview', 'changesRequired', 'notApplicable'].includes(status) ||
      !Array.isArray(criteria) ||
      !criteria.length ||
      !criteria.every(nonempty)
    ) {
      throw new Error(`Invalid review in ${inventory} for ${scope.join(' / ')}`);
    }
    if (
      (status === 'gold' && !paths?.length) ||
      (paths !== undefined && (!Array.isArray(paths) || !paths.every(validPath)))
    ) {
      throw new Error(`List protected repository files or directories for ${scope.join(' / ')}`);
    }
    for (const criterion of criteria) {
      const key = [...scope, criterion].join(' / ');
      if (entries.has(key)) throw new Error(`Duplicate component review for ${key}`);
      entries.set(key, review);
    }
  }
  return entries;
}

function covers(file, path) {
  return file === path || file.startsWith(`${path}/`);
}

export function checkGold(before, after, changedFiles, files) {
  const previous = byCriterion(before);
  const current = byCriterion(after);
  const violations = [];
  for (const [key, record] of current) {
    if (record.status !== 'gold') continue;
    for (const path of record.paths) {
      if (!files.some((file) => covers(file, path))) {
        violations.push(`${key} protects a nonexistent path ${path}`);
      }
    }
  }
  for (const [key, record] of previous) {
    if (record.status !== 'gold') continue;
    const next = current.get(key);
    if (next && next.evidence.trim() !== record.evidence.trim()) continue;
    const hit = changedFiles.find((file) => record.paths.some((path) => covers(file, path)));
    if (
      hit ||
      next?.status !== 'gold' ||
      next.reviewer !== record.reviewer ||
      next.date !== record.date ||
      next.paths.toSorted().join('\0') !== record.paths.toSorted().join('\0')
    ) {
      violations.push(`${key} requires renewed approval for ${hit ?? 'the review change'}`);
    }
  }
  if (violations.length) {
    throw new Error(
      `${violations.join('\n')}\nObtain human approval and record new evidence in ${inventory}.`
    );
  }
}

function run(staged) {
  const exists = git('ls-tree', '--name-only', 'HEAD', '--', inventory);
  const before = exists ? JSON.parse(git('show', `HEAD:${inventory}`)) : { reviews: [] };
  if (staged && !git('ls-files', '--', inventory)) {
    if (!exists) return;
    throw new Error(`Restore the required inventory ${inventory}`);
  }
  const after = JSON.parse(
    staged ? git('show', `:${inventory}`) : readFileSync(new URL(inventory, root), 'utf8')
  );
  const changes = [];
  let files = [];
  if (
    before.reviews.some((r) => r.status === 'gold') ||
    after.reviews.some((r) => r.status === 'gold')
  ) {
    const source = staged ? ['--cached'] : [];
    const untracked = staged
      ? []
      : git('ls-files', '-z', '--others', '--exclude-standard').split('\0');
    changes.push(
      ...git('diff', '--name-only', '--no-renames', '-z', ...source, 'HEAD').split('\0'),
      ...untracked
    );
    const deleted = new Set(staged ? [] : git('ls-files', '-z', '--deleted').split('\0'));
    files = git('ls-files', '-z')
      .split('\0')
      .filter((file) => !deleted.has(file))
      .concat(untracked);
  }
  checkGold(before, after, changes, files);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    run(process.argv.includes('--staged'));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
