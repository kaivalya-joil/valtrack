
const API_BASE_URL = "http://127.0.0.1:5000";

export async function getPlayerStats() {
    const response = await fetch(`${API_BASE_URL}/api/stats`);

    if (!response.ok) {
        throw new Error("Failed to fetch player statistics");
    }

    return response.json();
}

export async function getMatchHistory() {
    const response = await fetch(`${API_BASE_URL}/api/matches`);

    if (!response.ok) {
        throw new Error("Failed to fetch match history");
    }

    return response.json();
}


export async function getValorantContent() {
    const response = await fetch(
        "http://127.0.0.1:5000/api/riot/content"
    );

    if (!response.ok) {
        throw new Error("Failed to fetch Riot game content");
    }

    return response.json();
}
