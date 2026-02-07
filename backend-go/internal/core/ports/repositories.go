package ports

import "crow-tracker-backend/internal/core/domain"

type UserRepository interface {
	Save(user domain.User) error
	FindByEmail(email string) (domain.User, error)
	Exists(email string) (bool, error)
}

type MatchRepository interface {
	Save(match domain.Match) error
	GetAll() ([]domain.Match, error)
	GetTopMapsByPlayer(userID string) ([]domain.MapStat, error)
}
