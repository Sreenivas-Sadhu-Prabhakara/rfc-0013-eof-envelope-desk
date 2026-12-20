# EOF Envelope Desk

Calculate the 80 known non-text bits of an EOF envelope, compare totals for multiple files, and explore explicit manual-padding or word-alignment assumptions without hiding the unknown in the source.

**[Open the utility](https://sreenivas-sadhu-prabhakara.github.io/rfc-0013-eof-envelope-desk/)** · [Source](https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0013-eof-envelope-desk) · [RFC 13](https://www.rfc-editor.org/rfc/rfc13.txt) · [Official metadata](https://www.rfc-editor.org/info/rfc13) · [Errata](https://www.rfc-editor.org/errata_search.php?rfc=13)

## Benefit and audience

See why a message with no file text still occupies space, and keep unknown padding separate from known field sizes. For digital-literacy learners and teachers explaining protocol overhead.

## Run and test

Serve this folder with `python3 -m http.server 8000`, then visit http://localhost:8000. There is no build step and no runtime dependency. `file://` module loading is not supported by all browsers.

Run `node --test` or `npm test` with Node 22 or later. Tests exercise the pure functions in `core.mjs`, including empty, malformed and boundary inputs. `app.mjs` renders only text nodes for user input.

The utility runs offline in an already loaded tab; offline reload is not guaranteed. There are no external assets, tracking, uploads or storage. Reloading resets the inputs. Worksheet export is a local plain-text download. All assets use relative paths for GitHub Pages. Native labeled controls, visible focus, a skip link, live result/error announcements and scrollable result tables support keyboard use.

## Example

With unknown padding, the complete size stays unknown. If you assume minimum padding to align the whole envelope to 36-bit words, 80 bits need 28 padding bits: 108 bits per EOF. Ten such EOFs would contain 1,080 bits, a 135-byte arithmetic equivalent.

## Evidence and limits

RFC 13 Figure 1 (page 1): 32-bit leader, 32-bit marking, 16-bit checksum and padding with width shown as a question mark.

Default padding is unknown and total size remains unknown. Optional manual padding and minimal alignment of the whole 80-bit envelope are original teaching assumptions, not RFC requirements. One EOF per file is a planning assumption. Aggregate byte-equivalent is arithmetic, not packet serialization. No data-message size, checksum algorithm, field contents or transport overhead is inferred.

Read all 59 cached text lines including Figure 1; source is text, not PDF. Padding length, leader/marking contents, checksum algorithm and error/recovery semantics are absent. These tools are original educational interpretations of a 1969 proposal, not current standards. Official status UNKNOWN is not HISTORIC. No formal successor or update is listed.

The complete cached source was read before this tool was planned. Source format: `txt`. SHA-256: `8dc41faaae2bfc245d3c92a7165a4e10d2c3294e11377a8a06e2f351bc58b785`. Official metadata and errata checked on 2026-12-20. No matching errata were returned; that is not a proof of correctness. No formal successor or update is listed by the RFC Editor. RFC 11 is the referenced predecessor context.

Related reading: [RFC 11](https://www.rfc-editor.org/info/rfc11).

## Publication and contributions

The daily runner tests and publishes this directory as its own public repository and Pages website. The canonical URL above is the intended deployment target; this source bundle alone does not establish that publication succeeded. Pages serves the repository root; `.nojekyll` disables Jekyll processing. The inactive Actions template is `ci/test.yml`; the configured publisher cannot upload `.github/workflows` files. Local tests are enforced by the runner.

See [PROMOTION.md](PROMOTION.md) for copy prepared for manual sharing. No social messages are sent. Report issues with an input, expected result and RFC section. Original project code is MIT licensed; referenced RFCs retain their notices. Independent of the IETF and RFC Editor.
