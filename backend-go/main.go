package main

import (
	"crow-tracker-backend/internal/adapters/handler"
	"crow-tracker-backend/internal/adapters/repository"
	"crow-tracker-backend/internal/core/services"
	"crow-tracker-backend/internal/db"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	r := gin.Default()

	// Config CORS
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:5173", "http://localhost:3000"},
		AllowMethods:     []string{"GET", "POST"},
		AllowHeaders:     []string{"Origin", "Content-Type"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
	}))

	// 1. Initialize Infrastructure (Driven Adapters)
	db.InitDB()
	userRepo := repository.NewUserRepository()
	matchRepo := repository.NewMatchRepository()

	// 2. Initialize Core Logic (Application Services)
	rosterService := services.NewRosterService()
	if err := rosterService.LoadFromDirectory("../Mapeamento de Roosters"); err != nil {
		println("WARNING: Could not load roster data:", err.Error())
	}

	authService := services.NewAuthService(userRepo)
	matchService := services.NewMatchService(matchRepo)

	// 3. Initialize Entrypoint (Driving Adapter)
	httpHandler := handler.NewHTTPHandler(authService, rosterService, matchService)
	httpHandler.RegisterRoutes(r)

	// Run
	r.Run(":8080")
}
