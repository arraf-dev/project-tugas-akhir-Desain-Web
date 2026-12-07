import asyncio
import logging
import os
from concurrent.futures import ThreadPoolExecutor
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field

from classifier import MoodClassifier


INFERENCE_TIMEOUT_SECONDS = 12


@asynccontextmanager
async def lifespan(app):
    app.state.classifier = None
    app.state.pending = None
    try:
        app.state.classifier = MoodClassifier()
    except Exception as error:
        logging.getLogger("uvicorn.error").error("Model gagal dimuat (%s).", type(error).__name__)
    with ThreadPoolExecutor(max_workers=1) as executor:
        app.state.executor = executor
        yield


app = FastAPI(title="Mood Brew", lifespan=lifespan)
origins = os.getenv("MOOD_ALLOWED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173")
app.add_middleware(
    CORSMiddleware, allow_origins=[value.strip() for value in origins.split(",")],
    allow_methods=["POST", "GET"], allow_headers=["Content-Type"],
)


class MoodInput(BaseModel):
    text: str = Field(min_length=1, max_length=500, strict=True)


@app.exception_handler(RequestValidationError)
async def invalid_input(_request, _error):
    return JSONResponse(status_code=422, content={"detail": "Teks harus berisi 1–500 karakter."})


@app.get("/health")
async def health():
    if app.state.classifier is None:
        raise HTTPException(503, "Model belum tersedia.")
    return {"status": "ready", "device": str(app.state.classifier.device)}


@app.post("/api/mood/classify")
async def classify(payload: MoodInput):
    text = payload.text.strip()
    if not text:
        raise HTTPException(422, "Teks harus berisi 1–500 karakter.")
    if app.state.classifier is None:
        raise HTTPException(503, "Model belum tersedia.")
    if app.state.pending is not None and not app.state.pending.done():
        raise HTTPException(503, "Model sedang memproses permintaan lain.")

    # Pekerjaan PyTorch yang melewati batas waktu tetap menempati satu slot sampai selesai.
    future = app.state.executor.submit(app.state.classifier.classify, text)
    app.state.pending = future
    try:
        result = await asyncio.wait_for(asyncio.wrap_future(future), timeout=INFERENCE_TIMEOUT_SECONDS)
    except TimeoutError:
        raise HTTPException(504, "Analisis kehabisan waktu.") from None
    except Exception:
        raise HTTPException(503, "Analisis belum tersedia.") from None
    return JSONResponse(result, headers={"Cache-Control": "no-store"})
