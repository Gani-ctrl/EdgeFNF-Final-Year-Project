import csv
from datetime import datetime

def log_prediction(text, label, confidence):
    with open("prediction_log.csv", "a", newline='', encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow([datetime.now(), text, label, confidence])
