// Compose the daily activity card from GitHub's calendar and Platane/snk.
// Only the totals and the animation are published, never repository details.
import { readFileSync, writeFileSync } from 'node:fs';
const { totalContributions: total, weeks } = JSON.parse(readFileSync(0, 'utf8'));
const days = weeks.flatMap(w => w.contributionDays);
if (!Number.isInteger(total) || days.length < 360 || days.some(d=>!Number.isInteger(d.contributionCount))) {
  throw new Error('Incomplete contribution calendar');
}
const active = days.filter(d => d.contributionCount > 0).length;
const month = days.slice(-30).reduce((sum,d) => sum+d.contributionCount,0);
const snake = readFileSync('dist/github-contribution-grid-snake-dark.svg','utf8');
if (!snake.startsWith('<svg ') || !snake.includes('viewBox="-16 -32 880 192"')) {
  throw new Error('Unexpected snake dimensions');
}
const stats = [[total,'PAST YEAR','#77efbf'],[active,'ACTIVE DAYS','#ffbc77'],[month,'PAST 30 DAYS','#77ccff']];
const header = stats.map(([number,label,color],i)=>`
  <g transform="translate(${28+i*300} 18)">
    <text y="30" fill="${color}" font-size="33" font-weight="700">${number}</text>
    <text y="56" fill="#c7d4e4" font-size="17" letter-spacing="1">${label}</text>
  </g>`).join('');
const body = snake.slice(snake.indexOf('>')+1,snake.lastIndexOf('</svg>'));
writeFileSync('dist/activity.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 284" width="920" height="284">
<title>GitHub contributions · ${total} over the past year · ${active} active days · ${month} over the past 30 days</title>
<rect width="920" height="284" rx="18" fill="#0d1117"/>
<g font-family="Menlo, Consolas, monospace">${header}</g>
<path d="M308 22v53 M608 22v53" stroke="#344252"/>
<g transform="translate(36 116)">${body}</g>
<style>@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>
</svg>\n`);
