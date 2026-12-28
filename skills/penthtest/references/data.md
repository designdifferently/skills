# Data that changes the interface

Choose values that exercise the actual field. Derive expected behavior from the product contract. A documented rejection with a useful way forward is a pass. If a limit is unknown, record what happened and flag the missing rule separately.

## Local samples

From the installed skill directory run `node scripts/fixtures.mjs`, optionally adding a character limit from 1 to 10,000, for example `node scripts/fixtures.mjs 64`. It prints the path to a fresh temporary directory. `cases.json` contains text values and a file inventory. The default 64 is a sample length only. Remove the generated directory after testing unless it is needed for a retest. Without Node, create equivalent plain files and use the examples below.

## Text and numbers

- Start with a short valid value. Try empty, spaces only, pasted leading and trailing spaces, a single name, `Łucja O’Neill-Sato`, `李`, `ليلى 42`, `A & B + 50%`, emoji and an unbroken 256-letter name. Compare composed and decomposed accents. Try pasting, typing, editing the middle and undo. During IME composition Enter should accept the candidate without submitting the form.
- At a documented limit N, compare N−1, N and N+1 in the product’s units. ASCII makes a useful control. Compare a multi-code-point emoji or accented letter when bytes, UTF-16 units and visible characters diverge. Check the counter, error, stored value and display agree. Look for silent truncation and damaged characters.
- For codes preserve leading zeros. For quantities try blank vs zero, negative, exact bounds and one step outside. Compare locale decimals, grouping, rounding and units. For dates try a leap day, end of month and a time-zone boundary where relevant. Check the same value after reopening.

## File selection and upload

1. Read the advertised type, count and size rules. Start with a small genuine allowed file. Exercise the picker and drop zone if supported. Check the chosen name, preview and status refer to the same file.
2. Compare a valid but unsupported format, an empty file, a file with no extension, an uppercase extension and a long name with spaces, dots and accents. Try two different files with the same basename. Check that the distinguishing suffix stays visible and a replacement updates the preview.
3. Test a mixed batch. Check each outcome against the product’s all-or-nothing or partial acceptance policy. Cancel the picker, remove and reselect the same file, interrupt a mock upload, then retry. Verify that accepted items appear once, no stale progress remains and unrelated inputs survive.
4. Use small local fixtures for count and byte limits. For large limits, simulate sizes in the project test harness. Label simulated results. Never use private files or send test data to a live third party.

## Where the data ends up

- Follow a value through every surface in scope, including compressed rows, confirmation, search and edit. Compare narrow and wide layouts, text enlargement and supported writing directions. Check that long tokens wrap or remain accessible, full values can be read, and actions stay reachable.
- Try missing images, absent optional fields, zero items, one item, a full page and one more. Filter to zero and clear. Sort two identically named entries. Verify selection, focus and actions follow the intended item rather than its old row.
