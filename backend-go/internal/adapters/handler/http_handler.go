package handler

import (
	"crow-tracker-backend/internal/core/domain"
	"crow-tracker-backend/internal/core/ports"
	"net/http"

	"github.com/gin-gonic/gin"
)

type HTTPHandler struct {
	authService   ports.AuthService
	rosterService ports.RosterService
	matchService  ports.MatchService
}

func NewHTTPHandler(auth ports.AuthService, roster ports.RosterService, match ports.MatchService) *HTTPHandler {
	return &HTTPHandler{
		authService:   auth,
		rosterService: roster,
		matchService:  match,
	}
}

func (h *HTTPHandler) RegisterRoutes(r *gin.Engine) {
	// Auth Routes
	r.POST("/api/register", h.register)
	r.POST("/api/login", h.login)

	// Data Routes
	r.POST("/api/track", h.trackMatch)
	r.GET("/api/matches", h.getMatches)
	r.GET("/api/teams", h.getTeams)
	r.GET("/api/player/:tag", h.getPlayer)
	r.GET("/api/analytics/player/:tag/maps", h.getPlayerMapStats)

	// Health Check
	r.GET("/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{"status": "Crow Tracker Backend is Online"})
	})
}

// Auth Handlers
func (h *HTTPHandler) register(c *gin.Context) {
	var req domain.RegisterRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if err := h.authService.Register(req); err != nil {
		c.JSON(http.StatusConflict, gin.H{"error": "Failed to register user: " + err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "User created successfully"})
}

func (h *HTTPHandler) login(c *gin.Context) {
	var req domain.LoginRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	user, err := h.authService.Login(req)
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid credentials"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Login successful",
		"user_id": user.ID,
		"tag":     user.BrawlTag,
	})
}

// Match Handlers
func (h *HTTPHandler) trackMatch(c *gin.Context) {
	var req domain.MatchData
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if err := h.matchService.TrackMatch(req); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save match"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"status":   "success",
		"match_id": req.MatchID,
		"message":  "Data ingested successfully",
	})
}

func (h *HTTPHandler) getMatches(c *gin.Context) {
	matches, err := h.matchService.GetAllMatches()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch matches"})
		return
	}
	c.JSON(http.StatusOK, matches)
}

func (h *HTTPHandler) getPlayerMapStats(c *gin.Context) {
	tag := c.Param("tag")
	stats, err := h.matchService.GetTopMapsByPlayer(tag)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch map stats"})
		return
	}
	c.JSON(http.StatusOK, stats)
}

// Roster Handlers
func (h *HTTPHandler) getTeams(c *gin.Context) {
	c.JSON(http.StatusOK, h.rosterService.GetAllTeams())
}

func (h *HTTPHandler) getPlayer(c *gin.Context) {
	tag := c.Param("tag")
	team, found := h.rosterService.GetTeamByPlayerTag(tag)
	if !found {
		c.JSON(http.StatusNotFound, gin.H{"error": "Player not found in pro roster"})
		return
	}
	c.JSON(http.StatusOK, team)
}
