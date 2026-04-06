## 2026-04-06 - Playwright Locators for RN Web State
**Learning:** In React Native Web, assigning `accessibilityState={{ selected: true }}` does not reliably output an explicit `aria-selected="true"` attribute in the DOM for direct Playwright attribute assertions. Assertions looking for the attribute will fail with "Actual value: None".
**Action:** Avoid using  in Playwright tests for React Native Web. Instead, rely on  to verify existence, or check visual cues (like class names) for active state.
## 2025-04-06 - Playwright Locators for RN Web State
**Learning:** In React Native Web, assigning `accessibilityState={{ selected: true }}` does not reliably output an explicit `aria-selected="true"` attribute in the DOM for direct Playwright attribute assertions.
**Action:** Avoid using `.to_have_attribute('aria-selected', 'true')` in Playwright tests for React Native Web.
