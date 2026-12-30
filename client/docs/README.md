# Editorial documents

The website uses a local PDF when a file listed in `../document-files.json` is present here. Use the original Sunday and Resignation PDFs and a PDF export of the Mahashivratri Google Doc. Rebuild to include new files.

In the full repository, run `npm run links` from the parent of `client/` to fetch missing files from the public NAPS Linktree. Existing files are preserved. The command also accepts an HTML copy of the Linktree page through the NAPS_LINKTREE_HTML environment variable.
