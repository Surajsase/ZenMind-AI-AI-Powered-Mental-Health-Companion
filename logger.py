import os
import csv
from datetime import datetime

def log_chat(session_id: str, query: str, response: str, is_crisis: bool, sentiment: str = "Unknown"):
    log_file = "chat_log.csv"
    file_exists = os.path.isfile(log_file)

    with open(log_file, mode="a", newline='', encoding="utf-8") as csvfile:
        writer = csv.writer(csvfile)
        if not file_exists:
            writer.writerow(["timestamp", "session_id", "query", "response", "crisis_flag", "sentiment"])
        writer.writerow([
            datetime.now().isoformat(),
            session_id,
            query,
            response,
            str(is_crisis),
            sentiment
        ])