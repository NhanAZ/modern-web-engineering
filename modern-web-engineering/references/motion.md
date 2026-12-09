# Motion and Micro-interactions

Motion should explain change, confirm an action, preserve spatial context, or express character. Responsiveness comes from immediate feedback and efficient rendering, not from animating everything.

- Use native CSS for simple hover, focus, color, and state transitions. Use `tw-animate-css` for compatible component enter/exit recipes where the current shadcn setup uses it. Use Motion for gestures, layout transitions, or coordinated interactions that need an animation engine.
- Prefer `transform` and `opacity` when suitable. Avoid `transition: all`, animating layout geometry unnecessarily, and repeated ornamental effects.
- Let animations be interrupted when a user acts again. Never block input while an animation completes.
- Respect `prefers-reduced-motion`; provide a reduced or immediate equivalent.
- Avoid layout shifts and test performance on lower-powered devices.
- Consider these starting ranges, not rules: micro-interactions 100–180 ms, menus/popovers 150–250 ms, dialogs/drawers 200–300 ms. Choose easing and spring behavior to fit distance and intent.
- Check enter and exit behavior, focus transfer, dismissal, and overlap for overlays. Prefer clear state changes over animated surprise.

If an optional animation skill is used, load only the focused skill and review its advice against this project’s motion and accessibility requirements.
