# Tag Builder

A tag builder is a component that allows users to create and manage tags.

## Requirements

- [ ] Input field to type tag text
- [ ] Add tag on Enter key press or input blur
- [ ] Display tags below the input
- [ ] Ability to remove individual tags
- [ ] Implement an "Undo" button for the last removed tag

## Implementation

Quick and dirty implementation using Vue 3 + TypeScript + Vite.

## Getting Started

```bash
pnpm install
pnpm run dev
```

## Screenshots

<img width="1283" height="600" alt="Screenshot 2025-10-22 at 6 59 24 PM" src="https://github.com/user-attachments/assets/93368b7a-ac63-402c-99be-32fc23cbc991" />

## TODO
Implementation meets the basic requirements but lacks accessibility and good user experience. The most critical gaps are:

 - No keyboard accessibility - screen reader users can't use this
 - No duplicate prevention - UX issue
 - Missing ARIA - fails WCAG complianceange
 - (Naive Vue architecture)
### Priorities

#### High 
 - [ ] Add ARIA labels and roles
 - [ ] Implement keyboard navigation
 - [ ] Prevent duplicate tags
 - [ ] Fix tag color stability (hash-based)
 - [ ] Add focus management
 - [ ] Ensure color contrast meets WCAG AA

#### Medium
 - [ ] Add input validation & error messages
 - [ ] Implement animations (TransitionGroup)
 - [ ] Add empty state
 - [ ] Extract logic to composable
 - [ ] Add max tags limit

#### Low
 - [ ] LocalStorage persistence
 - [ ] Export/copy functionality
 - [ ] Virtual scrolling for large lists
 - [ ] Debounce blur event
 - [ ] Theme toggle UI
