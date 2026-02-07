import cv2
import numpy as np
import mss
import time

# --- CONFIGURAÇÃO DE CALIBRAÇÃO ---
# Ajuste conforme o tamanho da janela do seu BlueStacks
ROI_AMMO = {'top': 600, 'left': 850, 'width': 200, 'height': 50}  # Área das barras laranjas
ROI_DAMAGE = {'top': 300, 'left': 700, 'width': 500, 'height': 400} # Área onde os brawlers lutam

# Limites de Cor HSV
LOWER_ORANGE = np.array([5, 150, 150]) # Cor da munição
UPPER_ORANGE = np.array([15, 255, 255])
LOWER_WHITE = np.array([0, 0, 200])    # Cor dos números de dano
UPPER_WHITE = np.array([180, 30, 255])

shots = 0
hits = 0
last_shot_time = 0

print("Analista Iniciado! Atire no bot para testar...")

with mss.mss() as sct:
    while True:
        # 1. Captura as áreas de interesse
        img_ammo = np.array(sct.grab(ROI_AMMO))
        img_damage = np.array(sct.grab(ROI_DAMAGE))

        # 2. Detectar Tiro (Queda na densidade de laranja)
        hsv_ammo = cv2.cvtColor(img_ammo, cv2.COLOR_BGRA2BGR)
        hsv_ammo = cv2.cvtColor(hsv_ammo, cv2.COLOR_BGR2HSV)
        mask_ammo = cv2.inRange(hsv_ammo, LOWER_ORANGE, UPPER_ORANGE)
        orange_pixels = cv2.countNonZero(mask_ammo)

        # Lógica simples: Se os pixels laranjas sumirem e der o cooldown, foi tiro
        if orange_pixels < 500 and (time.time() - last_shot_time > 0.2):
            shots += 1
            last_shot_time = time.time()
            print(f"🔥 TIRO DETECTADO! Total: {shots}")

        # 3. Detectar Acerto (Números brancos saltando)
        hsv_dmg = cv2.cvtColor(img_damage, cv2.COLOR_BGRA2BGR)
        hsv_dmg = cv2.cvtColor(hsv_dmg, cv2.COLOR_BGR2HSV)
        mask_dmg = cv2.inRange(hsv_dmg, LOWER_WHITE, UPPER_WHITE)
        white_pixels = cv2.countNonZero(mask_dmg)

        if white_pixels > 100: # Se aparecer um brilho branco de dano
            hits += 1
            print(f"🎯 ACERTO CONFIRMADO! Total: {hits} | Precisão: {(hits/shots)*100:.1f}%")

        # Visualização para o vídeo do Twitter
        cv2.imshow('Ammo Tracker', mask_ammo)
        cv2.imshow('Damage Tracker', mask_dmg)

        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

cv2.destroyAllWindows()