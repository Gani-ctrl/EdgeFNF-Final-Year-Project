import pandas as pd
import re
import os

RAW_DIR = "raw"
OUT_DIR = "processed"

os.makedirs(OUT_DIR, exist_ok=True)

FILES = {
    "train.tsv": "train.csv",
    "valid.tsv": "val.csv",
    "test.tsv": "test.csv"
}

FAKE_LABELS = ["pants-fire", "false", "barely-true"]
REAL_LABELS = ["half-true", "mostly-true", "true"]

def clean_text(text):
    text = str(text).lower()
    text = re.sub(r"http\S+", "", text)
    text = re.sub(r"[^a-z\s]", "", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text

def map_label(label):
    if label in FAKE_LABELS:
        return 0
    elif label in REAL_LABELS:
        return 1
    else:
        return None

for tsv_file, csv_file in FILES.items():
    path = os.path.join(RAW_DIR, tsv_file)
    df = pd.read_csv(path, sep="\t", header=None)

    df = df[[1, 2]]
    df.columns = ["label", "statement"]

    df["binary_label"] = df["label"].apply(map_label)
    df.dropna(inplace=True)

    df["text"] = df["statement"].apply(clean_text)

    df = df[["text", "binary_label"]]

    df.to_csv(os.path.join(OUT_DIR, csv_file), index=False)

print("✅ train.csv, val.csv, test.csv created successfully")
