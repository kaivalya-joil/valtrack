
import requests
from database import get_db_connection
from urllib.parse import quote

from flask import Flask, jsonify, request
from flask_cors import CORS

from config import Config


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    CORS(app)

    @app.route("/")
    def home():
        return jsonify({
            "message": "VALTRACK Backend is running!",
            "status": "success"
        })

    @app.route("/api/health")
    def health():
        return jsonify({
            "backend": "online",
            "application": "VALTRACK"
        })

    @app.route("/api/riot/test")
    def riot_test():
        api_key = app.config.get("RIOT_API_KEY")

        if not api_key:
            return jsonify({
                "status": "error",
                "message": "Riot API key not configured"
            }), 500

        response = requests.get(
            "https://americas.api.riotgames.com/riot/account/v1/accounts/by-riot-id/Example/1234",
            headers={"X-Riot-Token": api_key},
            timeout=15
        )

        return jsonify({
            "http_status": response.status_code,
            "riot_response": response.json()
            if response.content else None
        }), response.status_code

    @app.route("/api/riot/matchlist")
    def get_matchlist():
        game_name = request.args.get("gameName")
        tag_line = request.args.get("tagLine")

        if not game_name or not tag_line:
            return jsonify({
                "error": "Provide gameName and tagLine"
            }), 400

        api_key = app.config.get("RIOT_API_KEY")

        if not api_key:
            return jsonify({
                "error": "Riot API key not configured"
            }), 500

        headers = {"X-Riot-Token": api_key}

        account_url = (
            "https://americas.api.riotgames.com/"
            "riot/account/v1/accounts/by-riot-id/"
            f"{quote(game_name, safe='')}/"
            f"{quote(tag_line, safe='')}"
        )

        account_response = requests.get(
            account_url,
            headers=headers,
            timeout=15
        )

        if account_response.status_code != 200:
            return jsonify({
                "step": "Account lookup",
                "http_status": account_response.status_code,
                "response": account_response.text
            }), account_response.status_code

        puuid = account_response.json()["puuid"]

        match_url = (
            "https://asia.api.riotgames.com/"
            "val/match/v1/matchlists/by-puuid/"
            f"{quote(puuid, safe='')}"
        )

        match_response = requests.get(
            match_url,
            headers=headers,
            timeout=15
        )

        return jsonify({
            "step": "Match history",
            "http_status": match_response.status_code,
            "match_data": (
                match_response.json()
                if match_response.content else None
            )
        }), match_response.status_code

    @app.route("/api/matches")
    def get_matches():
        connection = get_db_connection()

        matches = connection.execute("""
            SELECT
                match_id,
                map_name,
                agent,
                result,
                kills,
                deaths,
                assists,
                acs,
                headshots,
                played_at,
                is_demo
            FROM matches
            ORDER BY played_at DESC
        """).fetchall()

        connection.close()

        return jsonify({
            "status": "success",
            "data_type": "DEMO DATA",
            "total_matches": len(matches),
            "matches": [dict(match) for match in matches]
        })

    @app.route("/api/stats")
    def get_player_stats():
        connection = get_db_connection()

        matches = connection.execute("""
            SELECT *
            FROM matches
        """).fetchall()

        connection.close()

        if not matches:
            return jsonify({
                "status": "error",
                "message": "No match data available"
            }), 404

        total_matches = len(matches)
        total_kills = sum(match["kills"] for match in matches)
        total_deaths = sum(match["deaths"] for match in matches)
        total_assists = sum(match["assists"] for match in matches)
        total_wins = sum(
            1 for match in matches if match["result"] == "Win"
        )
        total_acs = sum(match["acs"] for match in matches)

        total_headshots = sum(match["headshots"] for match in matches)
        total_bodyshots = sum(match["bodyshots"] for match in matches)
        total_legshots = sum(match["legshots"] for match in matches)

        total_shots = (
            total_headshots + total_bodyshots + total_legshots
        )

        return jsonify({
            "status": "success",
            "data_type": "DEMO DATA",
            "statistics": {
                "matches_played": total_matches,
                "wins": total_wins,
                "losses": total_matches - total_wins,
                "win_rate": round(total_wins / total_matches * 100, 2),
                "kills": total_kills,
                "deaths": total_deaths,
                "assists": total_assists,
                "kd_ratio": round(
                    total_kills / total_deaths, 2
                ) if total_deaths else 0,
                "average_acs": round(total_acs / total_matches, 2),
                "headshot_percentage": round(
                    total_headshots / total_shots * 100, 2
                ) if total_shots else 0
            }
        })


    @app.route("/api/riot/content")
    def get_riot_content():
        api_key = app.config.get("RIOT_API_KEY")

        if not api_key:
            return jsonify({
                "status": "error",
                "message": "Riot API key not configured"
            }), 500

        url = "https://ap.api.riotgames.com/val/content/v1/contents"

        try:
            response = requests.get(
                url,
                headers={"X-Riot-Token": api_key},
                params={"locale": "en-US"},
                timeout=15
            )

            if response.status_code != 200:
                return jsonify({
                    "status": "error",
                    "http_status": response.status_code,
                    "message": response.text[:500]
                }), response.status_code

            data = response.json()

            return jsonify({
                "status": "success",
                "locale": data.get("locale"),
                "version": data.get("version"),
                "characters": data.get("characters", []),
                "maps": data.get("maps", []),
                "chromas": data.get("chromas", []),
                "skins": data.get("skins", []),
                "acts": data.get("acts", [])
            })

        except requests.RequestException as error:
            return jsonify({
                "status": "error",
                "message": str(error)
            }), 502




    return app


app = create_app()


if __name__ == "__main__":
    app.run(debug=True, port=5000)
