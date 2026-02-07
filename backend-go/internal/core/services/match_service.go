package services

import (
	"crow-tracker-backend/internal/core/domain"
	"crow-tracker-backend/internal/core/ports"
)

type MatchService struct {
	repo ports.MatchRepository
}

func NewMatchService(repo ports.MatchRepository) ports.MatchService {
	return &MatchService{
		repo: repo,
	}
}

func (s *MatchService) TrackMatch(dto domain.MatchData) error {
	// Convert DTO to Domain Entity
	match := domain.Match{
		ID:         dto.MatchID,
		UserID:     dto.UserID,
		Brawler:    dto.BrawlerDetected,
		Result:     dto.Stats.Result,
		ShotsFired: dto.Stats.ShotsFired,
		ShotsHit:   dto.Stats.ShotsHit,
		Accuracy:   dto.Stats.AccuracyPercentage,
		Timestamp:  dto.Timestamp,
	}

	return s.repo.Save(match)
}

func (s *MatchService) GetAllMatches() ([]domain.Match, error) {
	return s.repo.GetAll()
}

func (s *MatchService) GetTopMapsByPlayer(userID string) ([]domain.MapStat, error) {
	return s.repo.GetTopMapsByPlayer(userID)
}
