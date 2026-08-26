# Plan: iPad Pro 2018 Lighting Performance Optimization

**Commit:** 3d320cf  
**Scope:** `style.css`, `script.js`  
**Goal:** Eliminate frame drops on iPad Pro 2018 (A12X, pointer:coarse, DPR 2) while keeping Lighting effects on and preserving the current visual richness.

## Background

On iPad Pro 2018 the app currently lands in `tier-full` (memory ≥ 4, cores ≥ 4, DPR ≤ 3). Playback stutters because:

1. **Per-tick O(n) DOM mutations:** `triggerAccentPadHit` walks all 128 pads every tick, removes `accent-hit` from every non-empty pad, then re-adds it via a double-RAF flush. Even on `mobile-full`, this creates dozens of style recalcs per beat.
2. **Expensive paint properties in animations:** `box-shadow` and `text-shadow` are animated/interpolated during `pad-accent-hit`, `beat-pop`, and the breathing keys for `.play-btn.playing` / `.bank-btn.active`. These cannot run on the GPU compositor on iOS WebKit and must be rasterized per frame.
3. **Per-element pseudo-element layers:** Every interactive element carries `::before` + `::after` Reveal Highlight layers; on a dense sequencer this is ~256 composited layers before counting chip/vol-bar/bank buttons.
4. **Beat-marker animations still interpolate text-shadow:** `mobile-full` only hides the result with `text-shadow: none`, but the keyframes still compute intermediate shadows.

The plan below replaces the high-cost paint animations with transform/opacity-only equivalents and collapses the per-tick pad loop into a single class toggle on the sequencer container.

## Changes

### 1. Replace per-pad accent-hit class toggle with a sequencer-level class

**File:** `script.js`  
**Current excerpt (lines 941-967):**

```js
function triggerAccentPadHit(step) {
  if (!lightingEnabled) return;
  if (!accentSteps.includes(step)) return;
  const duration = (0.5 * 60000) / bpm;
  const toAnimate = [];
  pads.forEach((row, rowIdx) => {
    row.forEach((pad, col) => {
      if (!pad || bankStates[currentBank][rowIdx][col] <= 0) return;
      pad.classList.remove("accent-hit");
      toAnimate.push(pad);
    });
  });
  if (toAnimate.length === 0) return;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toAnimate.forEach((pad) => pad.classList.add("accent-hit"));
    });
  });
  setTimeout(() => {
    toAnimate.forEach((pad) => pad.classList.remove("accent-hit"));
    refreshSelectedCenters();
    scheduleRevealUpdate();
  }, duration);
  refreshSelectedCenters();
  scheduleRevealUpdate();
}
```

**Target:**

```js
function triggerAccentPadHit(step) {
  if (!lightingEnabled) return;
  if (!accentSteps.includes(step)) return;
  const duration = (0.5 * 60000) / bpm;

  // Fast path: only need to know whether any non-empty pad exists.
  let hasAny = false;
  for (let r = 0; r < pads.length; r++) {
    const pad = pads[r][step];
    if (pad && bankStates[currentBank][r][step] > 0) {
      hasAny = true;
      break;
    }
  }
  if (!hasAny) return;

  sequencer.classList.remove("accent-hit-active");
  requestAnimationFrame(() => {
    sequencer.classList.add("accent-hit-active");
  });

  if (accentHitTimer) clearTimeout(accentHitTimer);
  accentHitTimer = setTimeout(() => {
    sequencer.classList.remove("accent-hit-active");
    accentHitTimer = null;
    if (!pointerCoarse) {
      refreshSelectedCenters();
      scheduleRevealUpdate();
    }
  }, duration);

  if (!pointerCoarse) {
    refreshSelectedCenters();
    scheduleRevealUpdate();
  }
}
```

Add near the top of `script.js` (after `let accentSteps = [];`):

```js
let accentHitTimer = null;
```

Update `stop()` (around line 1007) to clear the timer and remove the class:

```js
function stop() {
  isPlaying = false;
  prevStep = -1;
  playBtn.classList.remove("playing");
  appEl.classList.remove("is-playing");
  playheadBar.classList.remove("on");
  beatMarkers.querySelectorAll(".beat-marker.active").forEach((marker) => {
    marker.classList.remove("active");
    marker.classList.add("beat-leave");
  });
  sequencer.classList.remove("accent-hit-active");
  if (accentHitTimer) {
    clearTimeout(accentHitTimer);
    accentHitTimer = null;
  }
  document.querySelectorAll(".pad.accent-hit").forEach((pad) => pad.classList.remove("accent-hit"));
  refreshSelectedCenters();
  scheduleRevealUpdate();
  if (timer) clearTimeout(timer);
  timer = null;
  perfFrameSamples = [];
  perfLastFrameTime = 0;
}
```

**Rationale:** Reduces per-beat DOM mutations from up to 128 `classList` calls to a single class on the sequencer. The visual behavior stays identical because the container-level selector targets the same active pads.

---

### 2. Replace box-shadow accent burst with a GPU-only transform/opacity glow layer

**File:** `style.css`  
**Current excerpt (lines 1101-1119 and 2180-2202):**

```css
.pad.accent-hit {
  animation: pad-accent-hit var(--beat-accent-duration, 1.4s) forwards;
}

@keyframes pad-accent-hit {
  0%, 50%, 100% {
    box-shadow: 0 0 26px 6px rgba(255, 255, 255, calc(0.32 * var(--layer-ratio, 1)));
  }
}
```

and

```css
.tier-reduced .pad.accent-hit::after,
.tier-full .pad.accent-hit::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: 0 0 26px 6px rgba(255, 255, 255, calc(0.32 * var(--layer-ratio, 1)));
  opacity: 0;
  animation: pad-accent-hit-opacity var(--beat-accent-duration, 1.4s) forwards;
  pointer-events: none;
  z-index: 1;
}

@keyframes pad-accent-hit-opacity {
  0%, 100% { opacity: 0; }
  50% { opacity: 1; }
}
```

**Target:**

Replace both blocks with a single implementation that does not animate `box-shadow`. Use a pseudo-element radial gradient scaled with `transform` and faded with `opacity`. Exclude `tier-minimal` and disable the glow when lighting is off:

```css
/* Accent burst glow: transform + opacity only, no box-shadow animation */
:not(.tier-minimal) .accent-hit-active .pad.active {
  overflow: visible;
}

:not(.tier-minimal) .accent-hit-active .pad.active::after {
  content: "";
  position: absolute;
  inset: -7px;
  border: none;
  border-radius: 13px;
  background: radial-gradient(
    circle at center,
    rgba(255, 255, 255, calc(0.45 * var(--layer-ratio, 1))) 0%,
    rgba(255, 255, 255, calc(0.18 * var(--layer-ratio, 1))) 45%,
    transparent 70%
  );
  -webkit-mask: none;
  mask: none;
  opacity: 0;
  transform: scale(0.55);
  pointer-events: none;
  z-index: 2;
  animation: pad-accent-hit-glow var(--beat-accent-duration, 1.4s) forwards;
}

.app.lighting-off .accent-hit-active .pad.active::after,
.tier-minimal .accent-hit-active .pad.active::after {
  animation: none;
  opacity: 0;
}

@keyframes pad-accent-hit-glow {
  0%, 100% {
    opacity: 0;
    transform: scale(0.55);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
}
```

Remove or override the old mobile-full rule at lines 2271-2274:

```css
.app.mobile-full .pad.accent-hit::after {
  box-shadow: 0 0 16px 4px rgba(255, 255, 255, calc(0.28 * var(--layer-ratio, 1)));
}
```

**Target replacement:**

```css
.app.mobile-full .accent-hit-active .pad.active::after {
  inset: -5px;
  border-radius: 11px;
  background: radial-gradient(
    circle at center,
    rgba(255, 255, 255, calc(0.40 * var(--layer-ratio, 1))) 0%,
    rgba(255, 255, 255, calc(0.15 * var(--layer-ratio, 1))) 45%,
    transparent 70%
  );
}
```

Also remove the old `.pad.accent-hit` keyframe block so it does not fight with the new container selector.

**Rationale:** `transform` and `opacity` are the cheapest animatable properties; the radial gradient is a single static image per element, not a shadow rasterized each frame. The visual result is a soft white halo similar to the original 26px/6px box-shadow.

---

### 3. Convert breathing button halos from box-shadow keyframes to opacity keyframes

**File:** `style.css`  
**Current blocks:**

- Lines 492-500 (`@keyframes play-breathe` / `.play-btn.playing`)
- Lines 652-664 (`@keyframes bank-breathe` / `.bank-btn.active`)
- Lines 1950-2004 and 2074-2104 (tier-minimal/reduced already use opacity versions)

**Target:** Make the base desktop/full rules match the cheaper opacity-only approach already used by `tier-minimal` and `tier-reduced`.

Replace lines 492-500 with:

```css
.play-btn.playing {
  animation: none;
  box-shadow: 0 0 16px 3px rgba(255, 255, 255, 0.28);
}

.play-btn.playing::before {
  background: none;
  border: none;
  -webkit-mask: none;
  mask: none;
  opacity: 0;
  transform: scale(1);
  box-shadow: 0 0 32px 9px rgba(255, 255, 255, 0.48);
  animation: play-breathe-opacity 1.6s ease-in-out infinite;
}
```

Replace lines 652-664 with:

```css
.bank-btn.active {
  color: #fff;
  border-color: rgba(255, 255, 255, 0.55);
  animation: none;
  box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.15);
  overflow: visible;
}

.bank-btn.active::before {
  background: none;
  border: none;
  -webkit-mask: none;
  mask: none;
  opacity: 0;
  transform: scale(1);
  box-shadow: 0 0 10px 2px rgba(255, 255, 255, 0.35);
  animation: bank-breathe-opacity 2.2s ease-in-out infinite;
}
```

Ensure the opacity keyframes exist once (they already do at lines 1967-1970 and 1989-1992):

```css
@keyframes play-breathe-opacity {
  0%, 100% { opacity: 0; }
  50% { opacity: 1; }
}

@keyframes bank-breathe-opacity {
  0%, 100% { opacity: 0; }
  50% { opacity: 1; }
}
```

**Rationale:** Removes two continuous `box-shadow` animations from the main thread paint workload.

---

### 4. Add a dedicated beat-pop variant without text-shadow interpolation

**File:** `style.css`  
**Current excerpt (lines 875-896):**

```css
.beat-number.active {
  animation: beat-pop var(--beat-accent-duration, 1.4s) forwards;
}

@keyframes beat-pop {
  0% {
    transform: scale(0.95) rotate(-1deg);
    text-shadow: none;
  }
  35% {
    transform: scale(2.05) rotate(3deg);
    text-shadow: 0 0 18px rgba(255, 255, 255, 1);
  }
  100% {
    transform: scale(1.7) rotate(2deg);
    text-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
  }
}
```

**Target:** Keep the text-shadow visible on desktop if desired, but for `mobile-full` use a shadow-free keyframe so the engine never has to interpolate `text-shadow`.

Add after the existing `beat-leave-no-glow` block (around line 931):

```css
.app.mobile-full .beat-number.active {
  animation: beat-pop-mobile var(--beat-accent-duration, 1.4s) forwards;
}

@keyframes beat-pop-mobile {
  0% {
    transform: scale(0.95) rotate(-1deg);
    color: var(--text-muted);
  }
  35% {
    transform: scale(2.05) rotate(3deg);
    color: #fff;
  }
  100% {
    transform: scale(1.7) rotate(2deg);
    color: #fff;
  }
}
```

The existing `.app.mobile-full .beat-number.active { text-shadow: none; }` at lines 2277-2279 should remain; it will now be combined with the new keyframe.

**Rationale:** Avoids computing `text-shadow` intermediate values on every frame for 16 beat markers.

---

### 5. Downgrade pointer:coarse full-tier devices to reduced or mobile-full

**File:** `script.js`  
**Current excerpt (lines 35-45):**

```js
let lightingTier = "full";
if (pointerCoarse) {
  if (memory >= 6 && cores >= 6 && dpr <= 3) lightingTier = "full";
  else if (memory >= 4 && cores >= 4 && dpr <= 3) lightingTier = "full";
  else if (memory >= 4 && cores >= 4) lightingTier = "reduced";
  else lightingTier = "minimal";
}
```

**Target:**

```js
let lightingTier = "full";
if (pointerCoarse) {
  // iPad-class tablets have plenty of CPU but iOS WebKit's box-shadow / shadow
  // interpolation is expensive. Use reduced as the ceiling for touch devices.
  if (memory >= 6 && cores >= 6 && dpr <= 3) lightingTier = "reduced";
  else if (memory >= 4 && cores >= 4 && dpr <= 3) lightingTier = "reduced";
  else if (memory >= 4 && cores >= 4) lightingTier = "reduced";
  else lightingTier = "minimal";
}
```

Keep the `mobile-full` class assignment so existing mobile overrides still apply:

```js
if (appEl) {
  appEl.classList.add(`tier-${lightingTier}`);
  if (pointerCoarse && lightingTier === "reduced") appEl.classList.add("mobile-full");
}
```

**Rationale:** iPad Pro 2018 currently runs `tier-full` despite being pointer:coarse. Reducing it to `reduced`/`mobile-full` disables continuous Reveal Highlight RAF and switches to the cheaper opacity-based rules. The visual downgrade is minimal because the new transform/opacity glows in this plan replace the expensive shadows.

---

### 6. Extend CSS containment (safely)

**File:** `style.css`  
**Target:** Add containment to `display-stage` for all tiers, and remove the now-redundant tier-scoped `contain` declarations.

Add after the tier-full block:

```css
/* Contain paint/layout for display-stage on all tiers.
   sequencer and beat-markers are excluded because accent glows / .time-sig
   extend beyond their boundaries and would be clipped by contain:paint. */
.display-stage {
  contain: layout style paint;
}
```

Then remove the duplicate `contain` declarations inside `.tier-minimal` / `.tier-reduced` / `.tier-full`.

**Rationale:** `contain: paint` limits invalidation in the visualization area. It is not applied to `sequencer` or `beat-markers` because the accent glow pseudo-elements and the absolutely-positioned `.time-sig` extend outside those containers and would be visually clipped.

---

### 7. Skip Reveal Highlight position caching on pointer:coarse mobile-full

**File:** `script.js`  
**Current excerpt (lines 1339-1345):**

```js
function refreshRevealEls() {
  if (lightingTier === "minimal") {
    revealEls = [];
    revealItems = [];
    return;
  }
```

**Target:**

```js
function refreshRevealEls() {
  if (lightingTier === "minimal" || (pointerCoarse && appEl?.classList.contains("mobile-full"))) {
    revealEls = [];
    revealItems = [];
    return;
  }
```

**Rationale:** Avoids a full `getBoundingClientRect` pass over the UI on load/resize when the mobile CSS already disables the pseudo-element strokes.

---

## Verification

1. **Visual parity check:** Open the app on iPad Pro 2018 (or Safari responsive mode with a touch pointer) with Lighting effects on. Play a pattern with accents. Confirm:
   - Active pads still glow on accent columns.
   - Beat numbers still scale up and turn white.
   - Play button and active bank button still breathe.
   - No obvious reduction in halo size/intensity.

2. **Performance check:**
   - Connect Safari Web Inspector → Timeline/Rendering.
   - Record 10 seconds of playback.
   - Before the fix: expect yellow/red Paint bars during accent beats and ~30-50 ms frame times.
   - After the fix: frames should stay near 16.7 ms; Paint cost during accents should drop significantly.

3. **Functionality check:**
   - Toggling Lighting effects off still removes all glows.
   - Toggling back on restores them.
   - Stop/Restart does not leave stuck accent glows.
   - Changing rhythm/sample kit still rebuilds pads correctly.

## Scope boundaries

- Do **not** change audio scheduling, sample loading, or the pad data model.
- Do **not** remove the `Lighting effects` toggle behavior.
- Do **not** alter the desktop `tier-full` mouse Reveal Highlight behavior beyond converting the two breathing box-shadow animations to opacity.
