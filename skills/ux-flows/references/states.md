# Forms, waits and recovery

## Before submission

Use a real form and submit button. Support Enter where appropriate. Associate visible labels above inputs and connect instructions and errors programmatically. Prefill reliable values that can be corrected. Accept harmless formatting differences. Clarify ambiguous amounts or dates. Keep password managers, paste and one-time code autofill working.

Validate after blur or a submit attempt, then update errors as the person corrects them. Avoid interrupting incomplete typing. On submit, identify and focus the first error or an error summary. Say how to fix it. Retain safe inputs. Separate destructive actions from Save. Offer genuine undo for reversible work and a specific confirmation for irreversible consequences.

## One intent, one result

- Guard the submit handler immediately against re-entry from clicks and Enter. Disable the submit action while pending, keep its width stable, label the wait and expose status to assistive technology. Preserve focus and offer a retry after a confirmed failure. Ignore late responses from superseded requests.
- A disabled button cannot guarantee a single charge. Verify the server supports a stable idempotency key per logical purchase, including retries, concurrent requests and response loss. Reuse it for that intent, create a new one for a changed purchase and reconcile unknown status before retrying. Do not claim success or repeat a charge after an ambiguous timeout. Test with mocks or a sandbox only.
- Optimistically update cheap reversible actions when rollback is clear. Restore the previous value on failure without clobbering newer edits. Keep irreversible actions pending until confirmed.
- Acknowledge input immediately. Use a skeleton matching the loaded structure for a predictable wait, compact progress for uncertain work and actual counts for known progress. Give every wait an exit, failure message or safe recovery. Keep existing useful data through a refresh.

## Messages

Keep one shared host. Update a single notification per operation from pending to outcome. Announce status once with suitable live-region priority. Keep actions keyboard reachable, pause timeout during hover or focus and allow dismissal. Keep critical information and recovery in the page. Preserve host behavior when restyling. Avoid stealing focus for a routine confirmation.

Exercise a double submit, error then retry, offline return, cancellation, concurrent edits and expired access. Verify what was retained, where focus landed and how many operations were actually performed.
