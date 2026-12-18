import sqlite3
import pandas as pd

def view_database():
    db_path = "zenmind_premium.db"
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()

    # Get list of tables
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
    tables = cursor.fetchall()

    print(f"\n--- ZenMind Premium Database Explorer ---")
    print(f"File: {db_path}\n")

    for table_name in tables:
        table_name = table_name[0]
        if table_name == "sqlite_sequence": continue
        
        print(f"--- TABLE: {table_name} ---")
        try:
            df = pd.read_sql_query(f"SELECT * FROM {table_name} LIMIT 5", conn)
            if df.empty:
                print("Status: Empty (No records yet)")
            else:
                print(df.to_string(index=False))
        except Exception as e:
            print(f"Error reading table: {e}")
        print("-" * 30 + "\n")

    conn.close()

if __name__ == "__main__":
    try:
        view_database()
    except Exception as e:
        print(f"Could not open database: {e}")
