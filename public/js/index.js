'use strict';

(function () {

    // Populate the review column the moment the page loads.
    document.body.onload = populateProjectData;

    async function populateProjectData() {
        try {
            const response = await fetch('/get-project-data', { method: 'POST' });
            const result = await response.json();
            document.querySelector('#project-name-holder').innerHTML = result.projectName;
            document.querySelector('#project-description-holder').innerHTML = result.projectDescription;
            document.querySelector('#artist-name-holder').innerHTML = result.artistName;
            document.querySelector('#editions-holder').innerHTML = result.numberOfEditions;
            document.querySelector('#price-holder').innerHTML = result.priceInPol;
            document.querySelector('#royalty-holder').innerHTML = result.royaltyBasisPoints;
            document.querySelector('#payout-wallet-holder').innerHTML = result.payoutWallet;
            document.querySelector('#release-date-holder').innerHTML = result.releaseDate;
            document.querySelector('#website-holder').innerHTML = result.website;
        } catch (err) {
            console.error('Could not load project data:', err);
        }
    }

    // Keep Hash: reload the preview with the SAME hash. If the deterministic
    // randomness is working, the art must look identical every time.
    document.querySelector('#keep-hash').addEventListener('click', () => {
        const h = document.querySelector('#hash-display').innerHTML;
        console.log('Keeping hash:', h);
        document.querySelector('#preview-frame')
            .setAttribute('src', `/iframe?hash=${h}`);
    });

    // New Hash: generate a fresh 16-character hex hash and reload the preview.
    document.querySelector('#new-hash').addEventListener('click', () => {
        const h = ''
            + Array.from({ length: 16 },
                () => '0123456789abcdef'[Math.floor(Math.random() * 16)])
                .join('');
        console.log('New hash:', h);
        document.querySelector('#hash-display').innerHTML = h;
        document.querySelector('#preview-frame')
            .setAttribute('src', `/iframe?hash=${h}`);
    });

    // Build: disable and hide the button so the sequence can only start once,
    // then launch the back end pipeline.
    document.querySelector('#build-sequence-button').addEventListener('click', async (e) => {
        e.target.disabled = true;
        e.target.style.display = 'none';
        document.querySelector('#build-status').innerHTML = 'Build sequence launched. Watch the terminal.';
        try {
            const response = await fetch('/build-sequence', { method: 'POST' });
            document.querySelector('#build-status').innerHTML = await response.text();
        } catch (err) {
            document.querySelector('#build-status').innerHTML = 'Build failed. Check the terminal.';
        }
    });

})();
