# Application Shell Specification

## Overview
The Sandbox-rpg shell features a sidebar navigation pattern that provides easy access to all major sections of the application. The sidebar remains persistent on desktop and transforms into a hamburger menu on mobile devices for optimal screen space usage.

## Navigation Structure
- Game Session → Core gameplay interface
- Session Management → Create/load games and campaigns
- Character & Inventory → Character creation and management
- Dynamic Components → LLM-generated UI element system
- Community Store → Browse and share game modes
- Model → Customize AI models (text, image, per-agent configuration)
- Settings → App preferences and configuration
- Help → Documentation and user guide

## User Menu
The user menu appears in the top right of the content area (outside the sidebar) and displays the user's avatar and username. Clicking opens a dropdown menu with logout and account options.

## Layout Pattern
Sidebar navigation with fixed left panel and scrollable content area. The sidebar displays the app logo at the top, followed by navigation items, with clean spacing and clear visual hierarchy.

## Responsive Behavior
- **Desktop:** Full sidebar visible on left (240px width), content area fills remaining space with user menu in top right
- **Tablet:** Sidebar remains visible but can be collapsed to save space
- **Mobile:** Sidebar hidden by default, accessible via hamburger menu icon in top left, slides in as overlay

## Design Notes
- Use violet (primary) for active navigation items and key accents
- Use emerald (secondary) for hover states and subtle highlights
- Use zinc (neutral) for backgrounds, borders, and text
- Apply Space Grotesk font for navigation labels and headings
- Apply Inter font for body text and UI elements
- Support both light and dark mode with appropriate color variants
- Sidebar should have subtle shadow/border to separate from content area
- Active nav item should have clear visual indicator (background + accent border)
