# Navigation and continuity

## Enter and leave

Make location, selected state and escape route clear. Preserve meaningful URLs, scroll position and Back behavior. Set scroll-padding or scroll-margin so sticky headers clear anchor targets. Keep a visible focus ring even on tinted surfaces. In a supported Android host let predictive Back reveal its true destination and cancel without committing. On the web preserve browser history gestures.

Open a modal with sensible initial focus, contain focus, make the background inert, and restore the trigger or next logical item on dismissal. Let Escape close one eligible layer. Keep nonmodal popovers nonblocking. Verify long content, keyboard navigation and nested dismissals.

## Find a command

Use visible choices and recent items. Keep learned order, with priority items near the ends of flexible lists. Use a native select for a short list. For lengthy filtering use an accessible combobox with a labelled input, expanded state, active option, arrows, Enter, Escape, a no-results state and a clear way back. Keep normal text editing. A daily app may benefit from a searchable command menu with shortcut hints and the same permissions as visible actions.

For pointer menus allow diagonal travel to a submenu using a safe corridor or small exit delay. Keep click and keyboard access.

## Grouped tooltips

Tooltips supplement a named control. Open immediately on keyboard focus. Keep the bubble reachable from its trigger, respect viewport edges and dismiss on Escape without moving focus. Put essential instructions in view. Use a button and popover for touch help or interactive content.

Use a **warm handoff** within each toolbar. Give adjacent buttons invisible hit areas that meet without overlap. Wait about 700 ms on the first hover, then fade in. Cancel the wait on early leave. Fade out only when leaving the group, over about 100 ms. While open or less than 300 ms after closing starts, cancel pending animations and replace the tooltip and its trigger association in the same frame. Skip both fades during swaps and for reduced motion. At 300 ms the next hover waits again. Sweep the row in both directions and check every frame for exactly one visible label.

## Stay oriented

When refreshing, keep valid cached results visible and mark stale data. Scope caches by user, access and query. Invalidate on permission change. Ignore late replies for an old route. Preload likely destinations on intent only when safe, idempotent and worth the data cost. Avoid speculative actions, private cross-account data and prefetch under data saving.

Before inserting history above a feed, measure the visible item and offset. Preserve that anchor after insertion without fighting browser anchoring. Follow new messages only when already at the bottom. Otherwise show a way to jump to them. Test delayed image sizes.

Apply a saved or system theme before first paint using the existing server or permitted bootstrap path. Keep hydration consistent. Suspend incidental transitions during the change and restore them after the new styles settle. Check cold load, refresh and system changes with both themes.
