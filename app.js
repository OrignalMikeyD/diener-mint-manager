import express from 'express';
import 'dotenv/config';
import * as utils from './utils/utils.js';
import { projectInfo } from './build/1-project-bundle/projectMeta.js';

const app = express();
const PORT = 8080;

// Local tool, static pages only. No EJS, no deployment, no auth.
app.use(express.static('public'));

// Button: build sequence. Calls the full build-and-deploy pipeline,
// which is a stub until Module 13 builds the back end.
app.post('/build-sequence', async (req, res) => {
    try {
        const result = await utils.completeBuildAndDeploySequence();
        res.send('Build sequence completed.');
    } catch (err) {
        console.error(err);
        res.status(500).send('Build sequence failed. Check the terminal.');
    }
});

// The preview window. Serves the animation for a given hash so the
// deterministic randomness can be verified by eye: same hash, same art.
app.get('/iframe', (req, res) => {
    const hash = req.query.hash ?? '0000000000000000';
    res.send(utils.buildIframePage(hash));
});

// The info column. Returns the project object so the front end can
// populate every field for review before anyone presses build.
app.post('/get-project-data', (req, res) => {
    res.json(projectInfo);
});

app.listen(PORT, () => {
    console.log(`Project manager running at http://localhost:${PORT}`);
});
