# Color and surfaces

Start from the existing palette. Name its main hue, neutral surfaces and accent. Keep semantic roles separate. Compare neutral grays with a subtle cool tint only when it suits the identity. Give tinted surfaces related, sufficiently dark or light text.

- Create a tonal ramp in OKLCH by varying lightness, holding hue steady and adjusting chroma near gamut limits. Equal lightness is an approximation. Inspect actual rendered colors and provide fallbacks for the supported browsers. Use opaque brand tints against a fixed base when they must stay stable. Try rgb(0 0 0 / 0.12) for a quiet light-theme divider. Verify the composite on each surface.
- Try linear-gradient(90deg in oklch, blue, orange) if an interpolation looks muddy. Check the hue route, chroma and midpoint. Add intermediate stops for a softer fade. Keep a plain background fallback.
- In dark mode raise foreground surface lightness to show elevation. Tame glaring saturation, retune outlines and verify disabled, selected and focused states. Layer a tight contact shadow with a softer ambient shadow where shadows remain visible.
- For concentric corners subtract the actual inset including border from the outer radius, clamping at zero. Try a continuous corner shape where supported with a standard radius fallback.
- Reserve translucent blur for a small useful accent. Test menus against moving content. Prefer a solid reading surface when contrast varies. Honor reduced transparency, increased contrast and forced colors with opaque backgrounds and visible boundaries.
- Measure contrast on the final background. Aim for at least 4.5:1 for normal text, 3:1 for large text and 3:1 for essential control boundaries and graphical cues. Pair color with text, shape or position. Inspect focus with the keyboard.

For a carousel, fade only overflowing edges with a mask such as linear-gradient(90deg, transparent, black 15% 85%, transparent). Adapt the fade to the available space and current position. Keep controls, focus rings and the first or last item clear of the mask.
