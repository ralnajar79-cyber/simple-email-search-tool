# Signal — Email OSINT Workspace

Here is the website link: https://peaceful-manatee-87b424.netlify.app

A small, static learning prototype based on the **Simple Email Search Tool** proposal. It helps a researcher search public web indexes for an email address, review the results, and record a four-source report.

## Run locally

Open `index.html` in a modern browser. No build step, server, account, or API key is required.

## Use

1. Enter an email address you own or are authorized to research.
2. Confirm that the selected search providers will receive the address.
3. Open each search page, review it, then record one of the three outcomes.
4. Export a JSON report of your recorded observations.

The app does not automatically crawl websites or verify accounts. Search results can be incomplete, stale, or unrelated. “No public result found” does not establish that an account does not exist, and a result does not prove account ownership.

## Privacy and responsible use

The app does not send the address to an app backend or save it to local storage. When a search is opened, the chosen third-party provider receives the query under its own policies. Use only for your own address or authorized research. This tool does not access private accounts, test passwords, bypass protections, or retrieve breach data.

## Hosting

This is a static site and can be deployed directly to Netlify. Publish the repository root; there is no build command or publish directory.
