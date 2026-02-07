package repository

import (
	"crow-tracker-backend/internal/core/domain"
	"crow-tracker-backend/internal/core/ports"
	"crow-tracker-backend/internal/db"
	"database/sql"
)

type SQLiteUserRepository struct{}

func NewUserRepository() ports.UserRepository {
	return &SQLiteUserRepository{}
}

func (r *SQLiteUserRepository) Save(user domain.User) error {
	stmt, err := db.DB.Prepare("INSERT INTO users(email, password_hash, brawl_tag, created_at) VALUES(?, ?, ?, ?)")
	if err != nil {
		return err
	}
	defer stmt.Close()

	_, err = stmt.Exec(user.Email, user.PasswordHash, user.BrawlTag, user.CreatedAt)
	return err
}

func (r *SQLiteUserRepository) FindByEmail(email string) (domain.User, error) {
	var user domain.User
	row := db.DB.QueryRow("SELECT id, email, password_hash, brawl_tag, created_at FROM users WHERE email = ?", email)

	if err := row.Scan(&user.ID, &user.Email, &user.PasswordHash, &user.BrawlTag, &user.CreatedAt); err != nil {
		if err == sql.ErrNoRows {
			return domain.User{}, domain.ErrUserNotFound
		}
		return domain.User{}, err
	}
	return user, nil
}

func (r *SQLiteUserRepository) Exists(email string) (bool, error) {
	var exists int
	err := db.DB.QueryRow("SELECT 1 FROM users WHERE email = ?", email).Scan(&exists)
	if err != nil {
		if err == sql.ErrNoRows {
			return false, nil
		}
		return false, err
	}
	return true, nil
}
