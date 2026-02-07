package domain

import "time"

// MatchStats holds the core gameplay metrics
type MatchStats struct {
	Result             string  `json:"result"`
	ShotsFired         int     `json:"shots_fired"`
	ShotsHit           int     `json:"shots_hit"`
	AccuracyPercentage float64 `json:"accuracy_percentage"`
	HealthBarDetected  bool    `json:"health_bar_detected"`
}

// Match represents the core match business entity
type Match struct {
	ID         string    `json:"id"`
	UserID     string    `json:"user_id"`
	Brawler    string    `json:"brawler"`
	Result     string    `json:"result"`
	ShotsFired int       `json:"shots_fired"`
	ShotsHit   int       `json:"shots_hit"`
	Accuracy   float64   `json:"accuracy"`
	Timestamp  time.Time `json:"timestamp"`
}

// MatchData represents the full payload sent by the Python script (DTO style)
// We keep it here or in ports, but for simplicity in domain for now as input model
type MatchData struct {
	UserID          string     `json:"user_id"`
	MatchID         string     `json:"match_id"`
	BrawlerDetected string     `json:"brawler_detected"`
	Timestamp       time.Time  `json:"timestamp"`
	Stats           MatchStats `json:"match_stats"`
	RawData         RawData    `json:"raw_data"`
}

type RawData struct {
	FrameCount int `json:"frame_count"`
	AvgFPS     int `json:"avg_fps"`
}

type MapStat struct {
	MapName string `json:"map_name"`
	Count   int    `json:"count"`
}
