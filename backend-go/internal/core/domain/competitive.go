package domain

// Player represents a single pro player
type Player struct {
	Name     string `json:"name"`
	GamerTag string `json:"gamerTag"`
	TeamID   string `json:"-"` // Internal link to Team
}

// Team represents a competitive team
type Team struct {
	ID           string   `json:"id"`
	Name         string   `json:"name"`
	TournamentID int      `json:"tournament_id"`
	Players      []Player `json:"players"`
	ImageURL     string   `json:"img"`
}
