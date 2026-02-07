package services

import (
	"crow-tracker-backend/internal/core/domain"
	"crow-tracker-backend/internal/core/ports"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
)

type RosterService struct {
	Teams   map[string]domain.Team
	Players map[string]domain.Player
}

// Ensure RosterService implements ports.RosterService
var _ ports.RosterService = (*RosterService)(nil)

func NewRosterService() *RosterService {
	return &RosterService{
		Teams:   make(map[string]domain.Team),
		Players: make(map[string]domain.Player),
	}
}

func (s *RosterService) LoadFromDirectory(dirPath string) error {
	files, err := filepath.Glob(filepath.Join(dirPath, "*.json"))
	if err != nil {
		return err
	}

	if len(files) == 0 {
		return fmt.Errorf("no json files found in %s", dirPath)
	}

	for _, file := range files {
		if err := s.loadFile(file); err != nil {
			fmt.Printf("Error loading file %s: %v\n", file, err)
		}
	}
	return nil
}

func (s *RosterService) loadFile(filePath string) error {
	content, err := os.ReadFile(filePath)
	if err != nil {
		return err
	}

	// Temporary struct for JSON parsing to map to Domain
	var data struct {
		Participants []struct {
			ID      string `json:"id"`
			Name    string `json:"name"`
			Players []struct {
				Name     string `json:"name"`
				GamerTag string `json:"gamerTag"`
			} `json:"players"`
			Img string `json:"img"`
		} `json:"participant"`
	}

	if err := json.Unmarshal(content, &data); err != nil {
		return err
	}

	for _, p := range data.Participants {
		team := domain.Team{
			ID:       p.ID,
			Name:     p.Name,
			ImageURL: p.Img,
		}

		for _, pl := range p.Players {
			player := domain.Player{
				Name:     pl.Name,
				GamerTag: pl.GamerTag,
				TeamID:   team.ID,
			}
			team.Players = append(team.Players, player)
			s.Players[pl.GamerTag] = player
		}

		s.Teams[p.ID] = team
	}

	return nil
}

func (s *RosterService) GetTeamByPlayerTag(tag string) (domain.Team, bool) {
	if !strings.HasPrefix(tag, "#") {
		tag = "#" + tag
	}

	player, exists := s.Players[tag]
	if !exists {
		return domain.Team{}, false
	}

	team, exists := s.Teams[player.TeamID]
	return team, exists
}

func (s *RosterService) GetAllTeams() map[string]domain.Team {
	return s.Teams
}
