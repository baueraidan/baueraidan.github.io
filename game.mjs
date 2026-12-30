import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** Builds Driftway, which has its own repository next to this one, and adds its pages to this site's. Every deploy replaces the
 * whole site, so without the game there's no build at all. With --ready, only checks that what would go online is what's been committed. */
const at = (path) => fileURLToPath(new URL(path, import.meta.url));
const [racer, dist] = [at('../racer/'), at('./dist/')];
const stop = (why) => {
  console.error(`Stopped: ${why}`);
  process.exit(1);
};
const git = (...said) => execFileSync('git', ['-C', racer, ...said], { encoding: 'utf8' }).trim();

if (!existsSync(`${racer}package.json`)) stop(`Driftway's repository isn't at ${racer}`);
if (process.argv.includes('--ready')) {
  if (git('branch', '--show-current') !== 'main') stop("Driftway's repository isn't on its main branch");
  if (git('status', '--porcelain')) stop("Driftway has changes that aren't committed");
} else {
  if (!existsSync(`${racer}node_modules`)) execFileSync('npm', ['ci'], { cwd: racer, stdio: 'inherit' });
  execFileSync('npm', ['run', 'build'], { cwd: racer, stdio: 'inherit' });
  const from = `${racer}dist/`;
  // All that's linked to, here, in the app and in what's been shared
  for (const file of ['driftway/index.html', 'driftway.jpg', 'driftway-places.mp4', 'one-more-run/index.html', 'race/index.html', 'app/packs.json']) {
    if (!existsSync(from + file)) stop(`Driftway was built without ${file}`);
  }
  const files = readdirSync(from, { recursive: true }).filter((file) => statSync(from + file).isFile());
  const both = files.filter((file) => existsSync(dist + file));
  if (both.length) stop(`both sites have ${both.join(', ')}`);
  cpSync(from, dist, { recursive: true });
  console.log(`Added Driftway: ${files.length} files`);
}
