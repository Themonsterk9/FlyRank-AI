Target File: src/components/ProfileSettingsPrecise.tsx
Stack Context: TypeScript, React, Tailwind CSS

Objective: Build a high-fidelity, production-ready Profile & Account Settings form component.

Constraints:
1. Form Validation Architecture: Use a robust validation schema pattern (such as 'react-hook-form' paired with a 'zod' schema, or an equivalent clean programmatic validation state handler). Do not rely solely on raw HTML5 input properties.
2. Fields & Validation Boundaries Rules:
   - Username: Minimum 3 characters, maximum 15 characters, alphanumeric only (no spaces, no symbols).
   - Email: Must validate proper email formatting and flag empty states.
   - Public Bio: Optional string, maximum 160 characters. Provide a live character tracking counter text indicator next to or below the textarea field (e.g., "45/160").
3. Accessibility (a11y): Every input field must have an explicit <label>. Dynamic error messages must be bound using `aria-describedby` matching the error container's ID, and the inputs must toggle `aria-invalid="true"` during error states.
4. Asynchronous States: The submit button must handle loading states. When submitting, disable the button, update the text to "Saving Changes...", and render a loading spinner.

Verification Step:
1. Provide a quick architectural implementation plan first.
2. Once I approve, write the high-fidelity component file.
3. Write a companion unit test file 'ProfileSettingsPrecise.test.tsx' that tests that a short username error triggers properly and that the submit button disables during execution.
  
