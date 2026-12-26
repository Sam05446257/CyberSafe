
import os
import base64
from pathlib import Path
from urllib.parse import urlparse

import requests
from flask import Flask, request, jsonify, send_from_directory
from dotenv import load_dotenv

PROJECT_DIR = Path(__file__).resolve().parent
load_dotenv(dotenv_path=PROJECT_DIR / ".env")

app = Flask(__name__)

VT_API_KEY = os.getenv("VT_API_KEY")
VT_URL = "https://www.virustotal.com/api/v3/urls"
app.logger.info("VirusTotal API key configured: %s", bool(VT_API_KEY))


@app.route("/")
def home():
    return send_from_directory(".", "index.html")


@app.route("/<path:filename>")
def files(filename):
    return send_from_directory(".", filename)


@app.route("/api/analyze-url", methods=["POST"])
def analyze_url():
    data = request.get_json(silent=True) or {}
    url = data.get("url", "").strip()

    if not VT_API_KEY:
        return jsonify({"error": "VirusTotal API key is not configured."}), 500

    parsed = urlparse(url)

    if parsed.scheme not in ("http", "https") or not parsed.hostname:
        return jsonify({
            "error": "Enter a valid URL beginning with http:// or https://"
        }), 400

    # Look up an existing VirusTotal report without submitting the URL.
    url_id = base64.urlsafe_b64encode(
        url.encode("utf-8")
    ).decode("ascii").rstrip("=")

    try:
        response = requests.get(
            f"{VT_URL}/{url_id}",
            headers={"x-apikey": VT_API_KEY},
            timeout=20
        )

        if response.status_code == 404:
            return jsonify({
                "status": "not_found",
                "message": "No existing VirusTotal report was found for this URL. It has not been submitted for scanning."
            }), 200

        response.raise_for_status()
        report = response.json()["data"]["attributes"]

        stats = report.get("last_analysis_stats", {})

        return jsonify({
            "status": "success",
            "url": url,
            "detections": stats.get("malicious", 0),
            "suspicious": stats.get("suspicious", 0),
            "harmless": stats.get("harmless", 0),
            "undetected": stats.get("undetected", 0),
            "total": sum(stats.values()),
            "message": "Existing VirusTotal reputation report retrieved."
        })

    except requests.exceptions.HTTPError as error:
        status = error.response.status_code if error.response is not None else 502
        if status == 401:
            message = "VirusTotal rejected the API key. Check your local .env file."
        elif status == 429:
            message = "VirusTotal API quota or rate limit reached. Try again later."
        else:
            message = f"VirusTotal returned an HTTP error ({status})."
        return jsonify({"error": message}), 502

    except requests.exceptions.RequestException:
        return jsonify({
            "error": "Could not connect to VirusTotal. Check your internet connection and try again."
        }), 502


if __name__ == "__main__":
    app.run(debug=True)
