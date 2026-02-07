import requests
import uuid
from datetime import datetime
import time

# URL do Backend Go
url = "http://localhost:8080/api/track"

# Dados simulados (o que o script real vai gerar)
payload = {
    "user_id": "ProPlayer_Guilherme",
    "match_id": str(uuid.uuid4()),
    "brawler_detected": "Crow",
    "timestamp": datetime.now().isoformat() + "Z", # Formato ISO 8601
    "match_stats": {
        "result": "Victory",
        "shots_fired": 50,
        "shots_hit": 38,
        "accuracy_percentage": 76.0,
        "health_bar_detected": True
    },
    "raw_data": {
        "frame_count": 2500,
        "avg_fps": 60
    }
}

print(f"Enviando dados da partida {payload['match_id']}...")

try:
    response = requests.post(url, json=payload)
    if response.status_code == 200:
        print("SUCESSO! Backend recebeu os dados.")
        print("Resposta do Servidor:", response.json())
    else:
        print(f"Erro {response.status_code}: {response.text}")

except requests.exceptions.ConnectionError:
    print("ERRO: O Backend Go não está rodando.")
    print("Dica: Abra o terminal, vá em 'backend-go' e digite 'go run main.go'")
