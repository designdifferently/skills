# Checklist

Go through every row that applies to the screens in scope. **Fix** means something fails and can be repaired without changing the design. **Call** means it works, but the owner decides. A deliberate, documented choice goes under Kept, whatever the row says.

## Start

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| U01 | Fix | Next step is not clear on the first screen | Make the existing first action visible |
| U02 | Fix | Empty state is the same for new, filtered and no access | Say which one it is |
| U03 | Fix | Asks for access or data before it is needed | Ask at the feature and say why |
| U04 | Fix | Tour hides the product | Let people skip and start |
| U05 | Fix | Words only the team knows | Words the customer uses |
| U06 | Call | Account needed before any value | Show something useful first |
| U07 | Call | Long setup | Defaults that can be changed later |

## Forms

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| U08 | Fix | Placeholder used as the only label | Visible label |
| U09 | Fix | Label not connected to its field | Connect them |
| U10 | Fix | Error while the person is still typing | Check after leaving the field or on submit |
| U11 | Fix | “Invalid input” | Say what is wrong and how to fix it |
| U12 | Fix | Rejects spaces or dashes in phone, card or code | Accept them and clean up |
| U13 | Fix | Rules appear only after a mistake | Show them before |
| U14 | Fix | Required and optional are not marked | Mark the smaller group |
| U15 | Fix | Enter does not submit | Real form and submit button |
| U16 | Fix | Focus stays at the bottom after errors | First error or a summary |
| U17 | Fix | Fields cleared after a failure | Keep them |
| U18 | Fix | Password cannot be shown or pasted | Allow both |
| U19 | Call | Field nobody needs now | Remove it or ask later |
| U20 | Call | Dropdown for two or three options | Radio buttons or a segmented control |

## Waiting and results

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| U21 | Fix | Second click sends it twice | Guard the submit. Flag the server guarantee |
| U22 | Fix | No sign that work has started | Immediate status |
| U23 | Fix | Long wait without progress or a way out | Real progress, cancel or leave |
| U24 | Fix | Progress that is not real | Honest status |
| U25 | Fix | Refresh empties the screen | Keep the old data until new data comes |
| U26 | Fix | Late answer replaces newer work | Ignore the old one |
| U27 | Fix | Failed save looks saved | Show the real state and a retry |
| U28 | Fix | No confirmation, or no link to the result | What happened, where it is, what next |

## Mistakes and way back

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| U29 | Fix | “Are you sure?” with Yes and No | Name the consequence and the action |
| U30 | Fix | Confirmation for harmless actions | Undo |
| U31 | Fix | Delete with no undo and no warning | One of them |
| U32 | Fix | Leaving loses unsaved work | Save a draft or warn |
| U33 | Fix | Error with no next step | Retry, edit or contact |
| U34 | Fix | Expired session loses the form | Keep it through sign-in |
| U35 | Fix | No connection looks like an error of the person | Say it and retry |
| U36 | Fix | No results and a dead end | Clear filters or change the search |
| U37 | Fix | Missing permission without a reason | Name the role and how to ask |

## Trust

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| U38 | Fix | Price, renewal or fee appears at the end | Show it before the commitment |
| U39 | Fix | Option selected in the company's favor | Neutral default, explicit consent |
| U40 | Fix | Decline is hidden or shaming | Equal, neutral words |
| U41 | Fix | False hurry or scarcity | Remove it |
| U42 | Fix | Canceling is harder than joining | Flag it to the owner |
| U43 | Fix | Personal result without its source | Say which data it uses |

## Coming back

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| U44 | Fix | Unfinished task is lost | Show it and let people continue |
| U45 | Fix | Settings, filter or tab reset on every visit | Remember them |
| U46 | Fix | Known person sees the introduction again | Go straight to work |
| U47 | Fix | Same information asked twice | Carry it over |
| U48 | Fix | Earlier choices hidden in later steps | Show them, allow a change |
| U49 | Call | Frequent task takes many steps | Shorter path for regulars |

Do not show IDs in the proposal. Use the running numbers there.
