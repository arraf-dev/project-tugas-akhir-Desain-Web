from time import perf_counter

import torch
from transformers import AutoModelForSequenceClassification, AutoTokenizer


MODEL_ID = "thoriqfy/indobert-emotion-classification"
REVISION = "928a5184bd286ff19dc51b4633f725432bba15b6"


class MoodClassifier:
    def __init__(self):
        options = {"revision": REVISION, "trust_remote_code": False}
        self.tokenizer = AutoTokenizer.from_pretrained(MODEL_ID, **options)
        model, info = AutoModelForSequenceClassification.from_pretrained(
            MODEL_ID, **options, use_safetensors=True, output_loading_info=True
        )
        # Transformers membentuk ulang buffer indeks posisi dari checkpoint BERT lama.
        unexpected = set(info.get("unexpected_keys", ())) - {"bert.embeddings.position_ids"}
        if unexpected or any(info.get(key) for key in ("missing_keys", "mismatched_keys", "error_msgs")):
            raise ValueError("Bobot model tidak lengkap atau tidak sesuai.")
        self.labels = model.config.id2label
        if set(self.labels) != set(range(len(self.labels))) or not all(
            isinstance(label, str) and model.config.label2id.get(label) == index
            for index, label in self.labels.items()
        ):
            raise ValueError("Peta label model tidak konsisten.")
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        self.model = model.to(self.device).eval()
        self.classify("Halo")  # Periksa jumlah logits nyata sebelum melayani permintaan.

    @torch.inference_mode()
    def classify(self, text):
        start = perf_counter()
        inputs = self.tokenizer(
            text, truncation=True, max_length=self.model.config.max_position_embeddings,
            return_tensors="pt"
        ).to(self.device)
        logits = self.model(**inputs).logits
        if logits.shape != (1, len(self.labels)) or not torch.isfinite(logits).all():
            raise ValueError("Logits model tidak valid.")
        score, index = logits[0].softmax(dim=-1).max(dim=-1)
        return {
            "label": self.labels[index.item()],
            "score": score.item(),
            "inferenceTimeMs": round((perf_counter() - start) * 1000, 2),
        }
