# VALTRACK

**Track. Analyze. Improve.**

VALTRACK is a free, player-focused VALORANT analytics platform designed to help players understand and improve their gameplay through retrospective performance analysis.

## Planned Features

- Personal match history
- Kill/Death ratio (K/D) statistics
- Average Combat Score (ACS)
- Headshot percentage
- Agent performance analysis
- Map performance analysis
- Weapon statistics, where supported by available data
- Historical performance trends

## Data Privacy

The planned production version will use Riot Sign On (RSO) to let players authenticate and explicitly opt in to sharing their personal VALORANT data.

Player-specific statistics will only be accessed and displayed in accordance with Riot Games' developer policies and the player's consent.

## Project Principles

- Free access for players
- Personal gameplay improvement
- Post-match analysis only
- No pre-match opponent scouting
- No real-time gameplay advantage or cheating functionality
- No alternative ranking or MMR system

## Technology Stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Python, Flask
- Database: SQLite for development; production database to be determined
- Data source: Riot Games API, subject to approval and endpoint availability

## Current Development Status

VALTRACK is under development.

The current prototype includes a dashboard, sample match statistics, analytics components, and Riot game content integration.

**Important:** Sample match statistics are demonstration data, not actual player match records. Riot Sign On and production access have not yet been implemented.

## Disclaimer

VALTRACK is an independent community project and is not endorsed by or affiliated with Riot Games.