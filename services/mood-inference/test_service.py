import asyncio
import threading
import unittest
from concurrent.futures import ThreadPoolExecutor
from unittest.mock import Mock, patch

from fastapi import HTTPException

import app as service


class InferenceErrorTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.pool = ThreadPoolExecutor(max_workers=1)
        self.addCleanup(self.pool.shutdown)
        self.classifier = Mock()
        state = service.app.state
        state.classifier = self.classifier
        state.pending = None
        state.executor = self.pool
        self.payload = service.MoodInput(text="Teks uji.")

    async def test_inference_error_has_generic_detail(self):
        self.classifier.classify.side_effect = ValueError("detail internal")
        with self.assertRaises(HTTPException) as caught:
            await service.classify(self.payload)
        self.assertEqual(caught.exception.status_code, 503)
        self.assertNotIn("internal", caught.exception.detail)

    async def test_timeout_keeps_slot_until_worker_finishes(self):
        release = threading.Event()
        self.classifier.classify.side_effect = lambda _text: release.wait(2)
        try:
            with patch.object(service, "INFERENCE_TIMEOUT_SECONDS", 0.05):
                with self.assertRaises(HTTPException) as timed_out:
                    await service.classify(self.payload)
            self.assertEqual(timed_out.exception.status_code, 504)
            with self.assertRaises(HTTPException) as busy:
                await service.classify(self.payload)
            self.assertEqual(busy.exception.status_code, 503)
        finally:
            release.set()
        await asyncio.wrap_future(service.app.state.pending)
        self.classifier.classify.side_effect = None
        self.classifier.classify.return_value = {"label": "Neutral", "score": 0.5, "inferenceTimeMs": 1}
        response = await service.classify(self.payload)
        self.assertEqual(response.status_code, 200)
