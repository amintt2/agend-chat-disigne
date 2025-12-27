# Sandbox-rpg

## Description
Sandbox-rpg is an immersive AI-powered role-playing game platform where the interface itself adapts dynamically to gameplay. Unlike static chat-based AI interactions, Sandbox-rpg creates contextual UI elements in real-time - inventories, stat trackers, mini-games, and custom components - based on what's happening in the story. Characters and their possessions persist across sessions in a database, and players can share complete game experiences through community-created modes.

## Problems & Solutions

### Problem 1: Static AI chat interfaces don't create immersive RPG experiences
When you chat with AI in "RPG mode," it's just text. Sandbox-rpg generates dynamic UI elements on the fly - if you buy a tavern, a revenue tracker appears; if you find a sword, your inventory updates visually.

### Problem 2: No persistence between AI gaming sessions
Traditional AI chats don't remember your character progression. Sandbox-rpg maintains a database of your characters, items, and achievements that you can carry into new adventures or start fresh.

### Problem 3: Limited variety in AI RPG experiences
Most AI games are one-off conversations. Sandbox-rpg has a community store where players share game modes (complete with custom personas, styles, and mechanics) via JSON configuration files.

### Problem 4: Lack of visual context and immersion
Text-only interfaces feel flat. Sandbox-rpg generates contextual background images that transition smoothly as your adventure progresses - taverns, dungeons, battlefields - bringing the story to life visually.

## Key Features
- **Dynamic modular interface**: LLM creates UI components (inventory, stats, mini-games) contextually during gameplay
- **Multi-panel layout**: Chat for conversation, thinking panel for AI reasoning, artifacts panel for dynamic components
- **AI-generated backgrounds**: Context-aware images with smooth transitions (blur when in neutral spaces)
- **Character & item persistence**: Database stores characters, items, and progress; choose to continue or start fresh each session
- **Customizable AI agents**: Game masters, companions, NPCs with generated emojis and personalities that users can customize
- **Turn-based gameplay systems**: Dice rolls, combat, resource management integrated into the interface
- **Community game mode store**: Share and discover JSON-configured game modes with custom personas, styles, and mechanics
- **Session management**: Create new games, load characters, choose whether to keep items from previous adventures
