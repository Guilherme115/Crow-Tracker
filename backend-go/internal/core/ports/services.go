package ports

import "crow-tracker-backend/internal/core/domain"

type AuthService interface {
	Register(req domain.RegisterRequest) error
	Login(req domain.LoginRequest) (domain.User, error)
}

type RosterService interface {
	LoadFromDirectory(path string) error
	GetTeamByPlayerTag(tag string) (domain.Team, bool)
	GetAllTeams() map[string]domain.Team
}

type MatchService interface {
	TrackMatch(dto domain.MatchData) error
	GetAllMatches() ([]domain.Match, error)
	GetTopMapsByPlayer(userID string) ([]domain.MapStat, error)
}
