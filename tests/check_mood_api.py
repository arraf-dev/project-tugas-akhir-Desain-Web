"""Uji HTTP terhadap service yang sedang berjalan; hanya memakai pustaka standar."""
import argparse
import json
from urllib.error import HTTPError
from urllib.request import Request, urlopen


def request(url, payload=None):
    data = json.dumps(payload).encode() if payload is not None else None
    req = Request(url, data=data, headers={"Content-Type": "application/json"})
    try:
        response = urlopen(req, timeout=20)
    except HTTPError as error:
        response = error
    with response:
        return response.status, json.load(response)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", default="http://127.0.0.1:8000")
    parser.add_argument("--unavailable", action="store_true")
    options = parser.parse_args()
    url = options.url.rstrip("/")
    endpoint = url + "/api/mood/classify"
    status, health = request(url + "/health")
    print("Health", status, health)
    assert status == (503 if options.unavailable else 200)
    for payload in [{}, {"text": "  "}, {"text": ""}, {"text": 42}, {"text": "x" * 501}]:
        status, body = request(endpoint, payload)
        assert status == 422 and set(body) == {"detail"} and isinstance(body["detail"], str)
    print("Validasi 422 lulus untuk field hilang, spasi, kosong, angka, dan 501 karakter.")
    if options.unavailable:
        assert request(endpoint, {"text": "Hari ini cerah."})[0] == 503
        print("Model tidak tersedia: klasifikasi mengembalikan 503.")
        return
    for case, text in [
        ("formal", "Saya senang karena tugas kuliah saya selesai tepat waktu."),
        ("slang", "Duh, kesel banget, udah nunggu lama malah batal."),
        ("500 karakter", "Halo " * 99 + "pagi!"),
    ]:
        status, body = request(endpoint, {"text": text})
        assert status == 200, (status, body)
        assert set(body) == {"label", "score", "inferenceTimeMs"}
        assert body["label"] in {"Sadness", "Anger", "Love", "Fear", "Happy", "Neutral"}
        assert 0 <= body["score"] <= 1 and body["inferenceTimeMs"] >= 0
        print(case, body)


if __name__ == "__main__":
    main()
