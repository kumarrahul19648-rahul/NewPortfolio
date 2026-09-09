#!/usr/bin/env python3
"""
============================================================================
RAHUL KUMAR FULL-STACK PORTFOLIO PYTHON SERVER
Port: 8080 (http://localhost:8080/)
============================================================================
"""

import http.server
import socketserver
import os
import json
import webbrowser
import sys
import mimetypes
from urllib.parse import urlparse, parse_qs

PORT = 8080
ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(ROOT_DIR, "server", "data", "portfolio.db.json")

# Ensure mime types
mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("application/javascript", ".jsx")
mimetypes.add_type("text/css", ".css")
mimetypes.add_type("application/json", ".json")
mimetypes.add_type("image/svg+xml", ".svg")

def get_db():
    try:
        if os.path.exists(DATA_FILE):
            with open(DATA_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
    except Exception:
        pass
    return {
        "inquiries": [],
        "reactions": {"claps": 24, "fire": 42, "heart": 18, "rocket": 35},
        "analytics": {"totalVisits": 1, "lastVisit": "2026-09-02T19:30:00Z"}
    }

def save_db(data):
    try:
        os.makedirs(os.path.dirname(DATA_FILE), exist_ok=True)
        with open(DATA_FILE, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2)
    except Exception as e:
        print(f"Error saving DB: {e}")

class PortfolioHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Enable CORS and caching headers
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def translate_path(self, path):
        # Normalize and remove query params
        path = urlparse(path).path
        clean_path = path.lstrip("/")

        # Check in root assets or dist assets
        if clean_path.startswith("assets/"):
            # First check in dist/assets
            target_dist = os.path.join(ROOT_DIR, "dist", clean_path)
            if os.path.exists(target_dist) and not os.path.isdir(target_dist):
                return target_dist
            # Then check in root assets
            target_root = os.path.join(ROOT_DIR, clean_path)
            if os.path.exists(target_root) and not os.path.isdir(target_root):
                return target_root

        # Check if requesting root public files (e.g. favicon.svg)
        if clean_path:
            dist_file = os.path.join(ROOT_DIR, "dist", clean_path)
            if os.path.exists(dist_file) and not os.path.isdir(dist_file):
                return dist_file
            public_file = os.path.join(ROOT_DIR, "public", clean_path)
            if os.path.exists(public_file) and not os.path.isdir(public_file):
                return public_file

        # Serve dist/index.html for SPA routes and root "/"
        dist_index = os.path.join(ROOT_DIR, "dist", "index.html")
        if os.path.exists(dist_index):
            return dist_index

        return super().translate_path(path)

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        # REST API Routes
        if path == "/api/profile":
            self.send_json_response({
                "name": "Rahul Kumar",
                "role": "Aspiring Software Developer & Computer Science Undergraduate",
                "university": "Lovely Professional University (LPU), Punjab",
                "email": "krahul53314@gmail.com",
                "phone": "+91 9546407370",
                "location": "Punjab / India • Open to Global Opportunities",
                "stats": {"cgpa": "8.2", "class12th": "90% (92% Math)", "certs": "03+"}
            })
            return
        elif path == "/api/reactions":
            db = get_db()
            self.send_json_response(db.get("reactions", {}))
            return
        elif path == "/api/stats":
            db = get_db()
            self.send_json_response({
                "analytics": db.get("analytics", {}),
                "inquiryCount": len(db.get("inquiries", []))
            })
            return
        elif path in ["/download-pdf", "/download-resume", "/resume.pdf", "/api/download-resume", "/assets/rahul_kumar_resume.pdf"]:
            pdf_path = os.path.join(ROOT_DIR, "assets", "rahul_kumar_resume.pdf")
            if os.path.exists(pdf_path):
                with open(pdf_path, "rb") as f:
                    pdf_bytes = f.read()
                self.send_response(200)
                self.send_header("Content-Type", "application/pdf")
                self.send_header("Content-Disposition", 'attachment; filename="Rahul_Kumar_Resume.pdf"')
                self.send_header("Content-Length", str(len(pdf_bytes)))
                self.end_headers()
                self.wfile.write(pdf_bytes)
                return

        # Fallback to serving static files from dist or root
        super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path
        content_length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(content_length) if content_length > 0 else b""
        
        data = {}
        try:
            if body:
                data = json.loads(body.decode("utf-8"))
        except Exception:
            pass

        if path == "/api/visit":
            db = get_db()
            analytics = db.setdefault("analytics", {"totalVisits": 0})
            analytics["totalVisits"] = analytics.get("totalVisits", 0) + 1
            save_db(db)
            self.send_json_response({"success": True, "totalVisits": analytics["totalVisits"]})
            return

        elif path.startswith("/api/reactions/"):
            reaction_type = path.split("/")[-1]
            db = get_db()
            reactions = db.setdefault("reactions", {"claps": 24, "fire": 42, "heart": 18, "rocket": 35})
            if reaction_type in reactions:
                reactions[reaction_type] += 1
            else:
                reactions[reaction_type] = 1
            save_db(db)
            self.send_json_response({"success": True, "type": reaction_type, "count": reactions[reaction_type]})
            return

        elif path == "/api/contact":
            if not data.get("name") or not data.get("email") or not data.get("message"):
                self.send_json_response({"error": "Name, email, and message are required."}, status=400)
                return
            db = get_db()
            inquiries = db.setdefault("inquiries", [])
            inquiry_id = f"inq_{len(inquiries) + 1}_{int(os.times().elapsed)}"
            new_inquiry = {
                "id": inquiry_id,
                "name": data.get("name"),
                "email": data.get("email"),
                "subject": data.get("subject", "General Inquiry"),
                "message": data.get("message"),
                "createdAt": "2026-09-02T19:30:00Z"
            }
            inquiries.append(new_inquiry)
            save_db(db)
            self.send_json_response({"success": True, "message": "Message successfully saved to database.", "inquiryId": inquiry_id})
            return

        self.send_json_response({"error": "Endpoint not found"}, status=404)

    def send_json_response(self, data, status=200):
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(data).encode("utf-8"))

def start_server():
    os.chdir(ROOT_DIR)
    
    # Try preferred port 8080, or fallback if occupied
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    for try_port in [8080, 8081, 5000, 3000]:
        try:
            httpd = socketserver.ThreadingTCPServer(("", try_port), PortfolioHandler)
            PORT = try_port
            break
        except OSError:
            continue
    else:
        print("ERROR: Could not bind to any port.")
        sys.exit(1)

    url = f"http://localhost:{PORT}/"
    print("\n" + "=" * 55)
    print(f">> RAHUL KUMAR PORTFOLIO SERVER IS ONLINE!")
    print(f">> Local Website: {url}")
    print(f">> Search Link:   {url}#search")
    print(f">> REST API:      {url}api/profile")
    print("=" * 55 + "\n")

    # Launch Chrome browser or system default
    browser_paths = [
        "C:/Program Files/Google/Chrome/Application/chrome.exe",
        "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
        os.path.expandvars(r"%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe"),
        "C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe",
        "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
    ]
    opened = False
    for b_path in browser_paths:
        if os.path.exists(b_path):
            try:
                webbrowser.register("preferred_browser", None, webbrowser.BackgroundBrowser(b_path))
                webbrowser.get("preferred_browser").open(url)
                opened = True
                break
            except Exception:
                pass
    if not opened:
        try:
            webbrowser.open(url)
        except Exception:
            pass

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping server...")
        httpd.server_close()

if __name__ == "__main__":
    start_server()
