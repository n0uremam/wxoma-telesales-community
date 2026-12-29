# Telesales CRM Community

A local-first lead tracker for small sales teams.

An independent, newly authored starter inspired by common business workflows. It is not a production CRM, release, fork, or source-code copy of any private system. It contains synthetic samples only.

## Quick start

Open `index.html` in a modern browser. For a local HTTP server, run `python3 -m http.server 8000` in this directory and open `http://localhost:8000`. No credentials, build step, external API, or package installation required.

## Features

- Add and remove leads with validation
- Track workflow statuses (New, Contacted, Follow-up, Won, Lost)
- Search and filter records
- Status summary and CSV export
- Browser-local persistence

## Tests

With Node.js 20 or later, run `node --test core.test.js`.

## Security and scope

This starter does not connect to any production database, server, or external API. Browser storage is local and unencrypted. No authentication, access control, multiuser synchronization, backups, or production security guarantees are provided. Do not enter real customer, employee, or confidential business information. Clear browser site data to remove local records.

Contributions improving validation, accessibility, tests and documentation are welcome. This repository is newly created; external adoption is not asserted.

## License

MIT.
