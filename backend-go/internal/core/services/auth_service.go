package services

import (
	"crow-tracker-backend/internal/core/domain"
	"crow-tracker-backend/internal/core/ports"
	"time"

	"golang.org/x/crypto/bcrypt"
)

type AuthService struct {
	userRepo ports.UserRepository
}

// NewAuthService creates a new instance implementing ports.AuthService
func NewAuthService(repo ports.UserRepository) ports.AuthService {
	return &AuthService{
		userRepo: repo,
	}
}

func (s *AuthService) Register(req domain.RegisterRequest) error {
	exists, err := s.userRepo.Exists(req.Email)
	if err != nil {
		return err
	}
	if exists {
		return domain.ErrEmailAlreadyExists
	}

	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)
	if err != nil {
		return err
	}

	user := domain.User{
		Email:        req.Email,
		PasswordHash: string(hashedPassword),
		BrawlTag:     req.BrawlTag,
		CreatedAt:    time.Now(),
	}

	return s.userRepo.Save(user)
}

func (s *AuthService) Login(req domain.LoginRequest) (domain.User, error) {
	user, err := s.userRepo.FindByEmail(req.Email)
	if err != nil {
		return domain.User{}, domain.ErrInvalidCredentials // Hide detail
	}

	if err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(req.Password)); err != nil {
		return domain.User{}, domain.ErrInvalidCredentials
	}

	return user, nil
}
