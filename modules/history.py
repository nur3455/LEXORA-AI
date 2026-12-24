import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent.parent / "database" / "translations.db"

def _connect():
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    with _connect() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS translations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                original TEXT NOT NULL,
                translated TEXT NOT NULL,
                source TEXT NOT NULL,
                target TEXT NOT NULL,
                tone TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
            )
        """)

def save_translation(original, translated, source, target, tone):
    with _connect() as conn:
        cursor = conn.execute(
            "INSERT INTO translations (original, translated, source, target, tone) VALUES (?, ?, ?, ?, ?)",
            (original, translated, source, target, tone)
        )
        return cursor.lastrowid

def get_history(limit=30):
    with _connect() as conn:
        rows = conn.execute(
            "SELECT id, original, translated, source, target, tone, created_at "
            "FROM translations ORDER BY id DESC LIMIT ?",
            (limit,)
        ).fetchall()
        return [dict(row) for row in rows]

def clear_history():
    with _connect() as conn:
        conn.execute("DELETE FROM translations")
