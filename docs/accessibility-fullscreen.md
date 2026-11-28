# Accessibility Implementation: Full-Screen Mode

## Overview

The TechLaundry application implements a persistent full-screen mode to provide an immersive, distraction-free experience for workers managing laundry orders. This feature is particularly useful for kiosk-style deployments or dedicated workstations.

## Implementation Location

- **File**: `src/App.tsx`
- **Lines**: 11-94

## Key Features

### 1. **Automatic Full-Screen Entry**

The application automatically attempts to enter full-screen mode when loaded:

```typescript
useEffect(() => {
    const enterFullscreen = async () => {
        try {
            if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
                await document.documentElement.requestFullscreen();
            }
        } catch (err) {
            console.log("Fullscreen request failed:", err);
        }
    };

    enterFullscreen();
}, []);
```

**Accessibility Benefits**:

- Maximizes screen real estate for better visibility
- Reduces visual distractions from other applications
- Improves focus on task at hand

### 2. **User Interaction Fallback**

If automatic full-screen fails (e.g., due to browser security restrictions), the app listens for user interactions:

```typescript
document.addEventListener("click", handleUserInteraction, { once: true });
document.addEventListener("touchstart", handleUserInteraction, { once: true });
```

**Why This Matters**:

- Browsers require user interaction before allowing full-screen
- Provides seamless transition after first user action
- Supports both mouse and touch interfaces

### 3. **Intelligent Escape Key Handling**

The implementation intercepts the Escape key to prevent accidental full-screen exits:

```typescript
const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
        if (e.shiftKey && document.fullscreenElement) {
            // Shift+Esc: Exit fullscreen intentionally
            isIntentionalExit = true;
            document.exitFullscreen();
        } else if (document.fullscreenElement) {
            // Regular Esc: Prevent fullscreen exit but allow UI interactions
            e.preventDefault();
            e.stopImmediatePropagation();

            // Dispatch new Esc event for UI components (dialogs, modals)
            const newEvent = new KeyboardEvent("keydown", {
                key: "Escape",
                code: "Escape",
                keyCode: 27,
                bubbles: true,
                cancelable: true,
            });
            e.target?.dispatchEvent(newEvent);
        }
    }
};
```

**Accessibility Benefits**:

- Prevents accidental exits that could disrupt workflow
- Still allows Escape key to close dialogs and modals
- Provides intentional exit mechanism (Shift+Esc)

### 4. **Auto-Recovery from Accidental Exits**

If full-screen is exited unintentionally, the app automatically re-enters:

```typescript
const handleFullscreenChange = () => {
    if (!document.fullscreenElement && !isIntentionalExit) {
        // User exited fullscreen accidentally, re-enter
        setTimeout(() => {
            enterFullscreen();
        }, 500);
    }
};
```

**Why This Helps**:

- Maintains consistent user experience
- Recovers from accidental F11 presses or other exit triggers
- 500ms delay prevents jarring immediate re-entry

## Keyboard Shortcuts

| Shortcut        | Action                                             |
| --------------- | -------------------------------------------------- |
| **Shift + Esc** | Exit full-screen mode intentionally                |
| **Esc**         | Close modals/dialogs (without exiting full-screen) |

## Accessibility Standards Compliance

### WCAG 2.1 Guidelines

1. **2.1.1 Keyboard (Level A)**: Full-screen can be controlled entirely via keyboard (Shift+Esc to exit)
2. **2.4.3 Focus Order (Level A)**: Full-screen mode doesn't disrupt natural focus order
3. **3.2.1 On Focus (Level A)**: Full-screen entry doesn't occur on focus, only on page load or user interaction

### Best Practices

- **Progressive Enhancement**: App works without full-screen if not supported
- **User Control**: Shift+Esc provides clear exit mechanism
- **No Content Loss**: All content remains accessible in full-screen mode
- **Event Propagation**: Escape key still works for closing UI components

## Browser Compatibility

The implementation checks for full-screen API support:

```typescript
if (!document.fullscreenElement && document.documentElement.requestFullscreen)
```

Supported browsers:

- ✅ Chrome/Edge 71+
- ✅ Firefox 64+
- ✅ Safari 15+
- ✅ Opera 58+

## Edge Cases Handled

1. **Browser Restrictions**: Graceful fallback if full-screen is blocked
2. **Multiple Exit Attempts**: Cooldown period prevents exit/re-enter loops
3. **User Intent Detection**: Distinguishes between intentional and accidental exits
4. **Touch Devices**: Supports both click and touch interactions
5. **UI Component Interaction**: Escape key still closes dialogs within full-screen

## Testing Recommendations

1. **Manual Testing**:
    - Press Esc and verify dialogs close without exiting full-screen
    - Press Shift+Esc and verify full-screen exits
    - Press F11 (or browser's full-screen shortcut) and verify auto-recovery
2. **Screen Reader Testing**:
    - Verify full-screen mode doesn't interrupt screen reader announcements
    - Confirm all content remains accessible

3. **Keyboard Navigation**:
    - Test that Tab order remains consistent in full-screen
    - Verify all interactive elements are reachable

## Known Limitations

1. **iOS Safari**: Full-screen API has limited support on iOS devices
2. **Browser Security**: First interaction required before entering full-screen
3. **Multiple Monitors**: Full-screen applies to current monitor only

## Future Improvements

- Add visual indicator showing Shift+Esc to exit
- Provide settings toggle to disable auto full-screen
- Add aria-live announcement when entering full-screen
- Consider F11 key detection for more intuitive exit
