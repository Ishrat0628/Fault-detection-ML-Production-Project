import sqlite3

# STEP 1: Connect to SQLite database
# If file does NOT exist → it will be created automatically
conn = sqlite3.connect("fault_data.db")

# STEP 2: Create cursor object
cursor = conn.cursor()

# STEP 3: Create table
cursor.execute("""
CREATE TABLE IF NOT EXISTS fault_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    Ua1 REAL,
    Ub1 REAL,
    Uc1 REAL,

    Ua2 REAL,
    Ub2 REAL,
    Uc2 REAL,

    Ua3 REAL,
    Ub3 REAL,
    Uc3 REAL,

    Ia1 REAL,
    Ib1 REAL,
    Ic1 REAL,

    Ia2 REAL,
    Ib2 REAL,
    Ic2 REAL,

    Ia3 REAL,
    Ib3 REAL,
    Ic3 REAL,

    Ia4 REAL,
    Ib4 REAL,
    Ic4 REAL,

    Ia5 REAL,
    Ib5 REAL,
    Ic5 REAL,

    line TEXT,
    position REAL,
    prediction TEXT,

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
""")

# STEP 4: Save changes
conn.commit()

# STEP 5: Close connection
conn.close()

print("✅ fault_data.db created and table fault_records added successfully!")