package db

import (
	"database/sql"
	"log"
	"os"
	"path/filepath"

	_ "github.com/glebarez/go-sqlite"
)

var DB *sql.DB

func InitDB() {
	// Ensure data directory exists
	if _, err := os.Stat("data"); os.IsNotExist(err) {
		os.Mkdir("data", 0755)
	}

	dbPath := filepath.Join("data", "crow_tracker.db")
	var err error
	DB, err = sql.Open("sqlite", dbPath)
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	if err = DB.Ping(); err != nil {
		log.Fatal("Failed to ping database:", err)
	}

	createTables()
	log.Println("Database initialized successfully at", dbPath)
}

func createTables() {
	schema := `
    CREATE TABLE IF NOT EXISTS matches (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        brawler TEXT,
        result TEXT,
        shots_fired INTEGER,
        shots_hit INTEGER,
        accuracy REAL,
        timestamp DATETIME,
        map_name TEXT,
        mode TEXT
    );

    CREATE TABLE IF NOT EXISTS players (
        tag TEXT PRIMARY KEY,
        name TEXT,
        team_id TEXT,
        trophies INTEGER,
        last_updated DATETIME
    );

    CREATE TABLE IF NOT EXISTS scrims (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        team_a_id TEXT,
        team_b_id TEXT,
        map_name TEXT,
        mode TEXT,
        winner_team_id TEXT,
        timestamp DATETIME
    );

    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE,
        password_hash TEXT,
        brawl_tag TEXT,
        created_at DATETIME
    );
    `

	_, err := DB.Exec(schema)
	if err != nil {
		log.Fatal("Failed to create tables:", err)
	}
}
