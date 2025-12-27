# Data Model

## Entities

### User
The person using Sandbox-rpg to play or create RPG experiences.

### Character
A player's RPG character with stats, inventory, and progression that persists across sessions. Characters can be reused in new games with the option to transfer their items and achievements.

### GameSession
An active or past game/campaign with its conversation history, current state, and participants. Sessions can include multiple agents with flexible roles.

### Item
Objects that characters own (swords, taverns, potions) with properties the LLM defines during gameplay. Items belong to characters and can transfer across sessions based on game rules.

### GameMode
A community-shared game configuration with personas, rules, styles, and mechanics in JSON format. Game modes define the theme and behavior of gameplay experiences.

### Agent
AI personas (game masters, companions, NPCs, players) with customizable personalities, emojis, and roles. Agents can take on different roles and even play without human participants.

### DynamicComponent
UI elements the LLM creates during gameplay (stat trackers, mini-games, resource displays). These components appear contextually and adapt to what's happening in the game.

### Message
Chat messages and game events in a session (player input, AI responses, dice rolls, narration). Messages form the conversation history of a game session.

## Relationships

- User has many Characters
- User has many GameSessions
- GameSession belongs to a User
- GameSession uses one GameMode
- GameSession has many Agents (with flexible roles - game master, player, storyteller)
- GameSession has many Messages
- GameSession can have many DynamicComponents (active during that session)
- Character belongs to a User
- Character has many Items (persist across sessions, transferable based on game rules)
- Item belongs to a Character
- Agent can participate in many GameSessions
- GameMode can be used by many GameSessions
- Message belongs to a GameSession
