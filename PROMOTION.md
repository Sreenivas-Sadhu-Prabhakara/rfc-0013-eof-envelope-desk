# Sharing kit — EOF Envelope Desk

## One-sentence benefit

See why a message with no file text still occupies space, and keep unknown padding separate from known field sizes.

## Short share post

EOF Envelope Desk: See why a message with no file text still occupies space, and keep unknown padding separate from known field sizes. Try this free, open-source browser lesson inspired by RFC 13: https://sreenivas-sadhu-prabhakara.github.io/rfc-0013-eof-envelope-desk/ An original educational interpretation of a 1969 proposal.

## Longer community post

What can an early networking proposal teach us today? EOF Envelope Desk turns RFC 13 into a hands-on lesson for digital-literacy learners and teachers explaining protocol overhead. Calculate the 80 known non-text bits of an EOF envelope, compare totals for multiple files, and explore explicit manual-padding or word-alignment assumptions without hiding the unknown in the source. With unknown padding, the complete size stays unknown. If you assume minimum padding to align the whole envelope to 36-bit words, 80 bits need 28 padding bits: 108 bits per EOF. Ten such EOFs would contain 1,080 bits, a 135-byte arithmetic equivalent.

The RFC's official status is UNKNOWN (Legacy), not HISTORIC. This is a historical educational tool, not a current protocol implementation. Assumptions and missing details are labeled beside the result. Inputs remain in your browser; the loaded tab works offline, with no account or tracking. Download a worksheet for discussion.

Try it after publication: https://sreenivas-sadhu-prabhakara.github.io/rfc-0013-eof-envelope-desk/
Source: https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0013-eof-envelope-desk
Original RFC: https://www.rfc-editor.org/rfc/rfc13.txt
Corrections and errata: https://www.rfc-editor.org/errata_search.php?rfc=13

## Teaching exercise

Compare the source-only view with 36-bit words. Which numbers come from the source and which depend on your assumption? Try 16-bit words and explain why the calculated padding changes to zero.

Ask learners to separate source-backed observations from assumptions. Discuss the result together and compare it with the linked RFC section.

## Sharing notes

Prepared for manual review and sharing; no social post has been sent. Confirm the daily runner has published and verified the site before using the public URL. Share where relevant to the community, invite corrections with source evidence, and collect voluntary feedback rather than tracking visitors.
