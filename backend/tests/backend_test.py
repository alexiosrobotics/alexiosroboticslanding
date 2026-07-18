"""Regression backend tests for Alexios Robotics API.

Covers:
- Health/root endpoint
- Inquiry create + persistence (GET)
- Newsletter signup + duplicate 409
"""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
if not BASE_URL:
    # Fallback to reading frontend/.env directly
    try:
        with open("/app/frontend/.env") as f:
            for line in f:
                if line.startswith("REACT_APP_BACKEND_URL="):
                    BASE_URL = line.split("=", 1)[1].strip().rstrip("/")
                    break
    except Exception:
        pass

API = f"{BASE_URL}/api"


@pytest.fixture(scope="session")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
def test_api_root(client):
    r = client.get(f"{API}/", timeout=15)
    assert r.status_code == 200
    data = r.json()
    assert "message" in data
    assert "Alexios" in data["message"]


# ---------- Inquiries ----------
class TestInquiries:
    def test_create_inquiry_engineering(self, client):
        payload = {
            "name": "TEST_Regression User",
            "email": f"test_reg_{uuid.uuid4().hex[:8]}@example.com",
            "organization": "TEST_Org",
            "inquiry_type": "engineering_contract",
            "message": "TEST_Regression inquiry after GH Pages config change.",
        }
        r = client.post(f"{API}/inquiries", json=payload, timeout=15)
        assert r.status_code == 201, r.text
        data = r.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["inquiry_type"] == "engineering_contract"
        assert data["organization"] == "TEST_Org"
        # Accept either `id` or `_id` (backend serializes by alias currently)
        assert data.get("id") or data.get("_id")
        assert data.get("created_at")

        # persistence check via list endpoint
        g = client.get(f"{API}/inquiries?inquiry_type=engineering_contract", timeout=15)
        assert g.status_code == 200
        arr = g.json()
        assert isinstance(arr, list)
        emails = [x["email"] for x in arr]
        assert payload["email"] in emails

    def test_create_inquiry_missing_message_400(self, client):
        payload = {
            "name": "TEST_Bad",
            "email": "bad@example.com",
            "inquiry_type": "general",
            "message": "",
        }
        r = client.post(f"{API}/inquiries", json=payload, timeout=15)
        assert r.status_code == 422  # pydantic validation

    def test_create_inquiry_invalid_email_422(self, client):
        payload = {
            "name": "TEST_Bad",
            "email": "not-an-email",
            "inquiry_type": "general",
            "message": "hello",
        }
        r = client.post(f"{API}/inquiries", json=payload, timeout=15)
        assert r.status_code == 422


# ---------- Newsletter ----------
class TestNewsletter:
    def test_newsletter_signup_and_duplicate(self, client):
        email = f"test_news_{uuid.uuid4().hex[:8]}@example.com"
        r1 = client.post(f"{API}/newsletter", json={"email": email}, timeout=15)
        assert r1.status_code == 201, r1.text
        d = r1.json()
        assert d["email"] == email
        assert d.get("synced_to_crm") is False
        assert d.get("created_at")

        # duplicate -> 409
        r2 = client.post(f"{API}/newsletter", json={"email": email}, timeout=15)
        assert r2.status_code == 409
        body = r2.json()
        assert "detail" in body
        assert "already" in body["detail"].lower()

    def test_newsletter_case_insensitive_dup(self, client):
        email = f"TEST_Case_{uuid.uuid4().hex[:8]}@Example.com"
        r1 = client.post(f"{API}/newsletter", json={"email": email}, timeout=15)
        assert r1.status_code == 201
        # lower-cased version should collide
        r2 = client.post(f"{API}/newsletter", json={"email": email.lower()}, timeout=15)
        assert r2.status_code == 409

    def test_newsletter_invalid_email_422(self, client):
        r = client.post(f"{API}/newsletter", json={"email": "not-an-email"}, timeout=15)
        assert r.status_code == 422

    def test_newsletter_list(self, client):
        r = client.get(f"{API}/newsletter", timeout=15)
        assert r.status_code == 200
        arr = r.json()
        assert isinstance(arr, list)
