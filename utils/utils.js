import fs from 'fs';
import path from 'path';

// Module 13 replaces this stub with the real pipeline:
// build animations, render images, write metadata, pin everything
// to IPFS through Pinata, deploy the contract, generate SQL.
export async function completeBuildAndDeploySequence() {
    console.log('You just smashed the build button. Pipeline arrives in Module 13.');
    return true;
}

// Serves the preview iframe. If the webpack bundle (main.js) exists in
// the project bundle folder, it is inlined so the animation renders with
// the given hash. Until the bundle is present, a placeholder confirms the
// hash plumbing works end to end.
export function buildIframePage(hash) {
    const bundlePath = path.resolve('build/1-project-bundle/main.js');
    if (fs.existsSync(bundlePath)) {
        const bundle = fs.readFileSync(bundlePath, 'utf8');
        return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>html,body{margin:0;background:#111;}</style></head>
<body>
<script>window.tokenHash = "${hash}";</script>
<script>${bundle}</script>
</body></html>`;
    }
    return `<!DOCTYPE html>
<html><head><meta charset="utf-8">
<style>html,body{margin:0;height:100%;display:flex;align-items:center;justify-content:center;
background:#111;color:#8f8;font-family:monospace;font-size:11px;text-align:center;}</style></head>
<body><div>hash received:<br>${hash}<br><br>drop main.js into<br>build/1-project-bundle/<br>to render the animation</div></body></html>`;
}
