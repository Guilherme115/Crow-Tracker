package repository

import (
	"crow-tracker-backend/internal/core/domain"
	"crow-tracker-backend/internal/core/ports"
	"crow-tracker-backend/internal/db"
	"log"
)

type SQLiteMatchRepository struct{}

func NewMatchRepository() ports.MatchRepository {
	return &SQLiteMatchRepository{}
}

func (r *SQLiteMatchRepository) Save(m domain.Match) error {
	stmt, err := db.DB.Prepare("INSERT INTO matches(id, user_id, brawler, result, shots_fired, shots_hit, accuracy, timestamp) VALUES(?, ?, ?, ?, ?, ?, ?, ?)")
	if err != nil {
		return err
	}
	defer stmt.Close()

	_, err = stmt.Exec(m.ID, m.UserID, m.Brawler, m.Result, m.ShotsFired, m.ShotsHit, m.Accuracy, m.Timestamp)
	if err != nil {
		log.Println("Error saving match:", err)
		return err
	}
	return nil
}

func (r *SQLiteMatchRepository) GetAll() ([]domain.Match, error) {
	rows, err := db.DB.Query("SELECT id, user_id, brawler, result, shots_fired, shots_hit, accuracy, timestamp FROM matches ORDER BY timestamp DESC")
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var matches []domain.Match
	for rows.Next() {
		var m domain.Match
		if err := rows.Scan(&m.ID, &m.UserID, &m.Brawler, &m.Result, &m.ShotsFired, &m.ShotsHit, &m.Accuracy, &m.Timestamp); err != nil {
			return nil, err
		}
		matches = append(matches, m)
	}
	return matches, nil
}

func (r *SQLiteMatchRepository) GetTopMapsByPlayer(userID string) ([]domain.MapStat, error) {
	rows, err := db.DB.Query("SELECT map_name, COUNT(*) as count FROM matches WHERE user_id = ? GROUP BY map_name ORDER BY count DESC", userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var stats []domain.MapStat
	for rows.Next() {
		var s domain.MapStat
		if err := rows.Scan(&s.MapName, &s.Count); err != nil {
			return nil, err
		}
		stats = append(stats, s)
	}
	return stats, nil
}
