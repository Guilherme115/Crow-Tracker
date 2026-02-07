import cv2
import numpy as np
import mss
import time
from collections import deque
import keyboard
import pyautogui
import os

class BrawlerTracker:
    def __init__(self, video_path=None):
        self.video_path = video_path
        self.cap = None
        
        if self.video_path:
            if not os.path.exists(self.video_path):
                print(f"ERRO: Arquivo de vídeo '{self.video_path}' não encontrado.")
                self.video_path = None
            else:
                self.cap = cv2.VideoCapture(self.video_path)
                print(f"Modo de Vídeo Ativado: {self.video_path}")
        
        if not self.cap:
            self.sct = mss.mss()
            try:
                self.monitor = self.sct.monitors[1]
            except IndexError:
                self.monitor = self.sct.monitors[0]
            print("Modo de Captura de Tela Ativado.")

        self.tracker = None
        self.tracking_active = False
        self.bbox = None
        
        # Contagem
        self.shots_fired = 0
        self.bullet_history = deque(maxlen=20)

        # Cor Padrão (PRESET: Projetil Azul)
        # H: ~110-130 (Azul), S: >100, V: >100
        self.lower_color = np.array([100, 100, 100]) 
        self.upper_color = np.array([130, 255, 255])
        self.calibrated = True # Tenta usar o preset direto!

        # Estado da UI
        self.selecting_roi = True
        self.game_area = None
        self.paused = False
        
        # Frame atual
        self.frame_current = None
        
        # Configurar Hotkey 'C'
        keyboard.on_press_key("c", self.calibrate_at_mouse)
        print("Hotkey 'C' ativada para calibração.")

    def calibrate_at_mouse(self, event):
        """Calibra a cor baseada na posição do mouse quando 'C' é pressionado."""
        if not self.calibrated and self.frame_current is not None:
             # Se for vídeo, calibração via mouse na janela (implementado em click_event)
             if self.cap:
                 print("Em modo vídeo, use o clique do mouse na janela para calibrar.")
                 return

             if self.game_area:
                mx, my = pyautogui.position()
                top = self.game_area["top"]
                left = self.game_area["left"]
                width = self.game_area["width"]
                height = self.game_area["height"]
                
                if left <= mx < left + width and top <= my < top + height:
                    rel_x = mx - left
                    rel_y = my - top
                    
                    try:
                        self._calibrate_from_pixel(rel_x, rel_y)
                    except Exception as e:
                        print(f"Erro na calibração: {e}")

    def calibrate_from_roi(self, frame):
        """Permite ao usuário desenhar uma caixa no tiro para calibrar."""
        r = cv2.selectROI("Selecione o Tiro (tente pegar so a cor dele)", frame, fromCenter=False, showCrosshair=True)
        cv2.destroyWindow("Selecione o Tiro (tente pegar so a cor dele)")
        
        if r[2] > 0 and r[3] > 0:
            roi = frame[int(r[1]):int(r[1]+r[3]), int(r[0]):int(r[0]+r[2])]
            hsv_roi = cv2.cvtColor(roi, cv2.COLOR_BGR2HSV)
            
            # Usar a media da cor + desvio padrao ou min/max com margem?
            # Vamos usar media + tolerancia generosa para cobrir variacoes
            mean_hsv = np.mean(hsv_roi, axis=(0,1))
            
            hue_tolerance = 15
            sat_tolerance = 60
            val_tolerance = 60
            
            self.lower_color = np.array([max(0, mean_hsv[0] - hue_tolerance), 
                                         max(0, mean_hsv[1] - sat_tolerance), 
                                         max(0, mean_hsv[2] - val_tolerance)])
            
            self.upper_color = np.array([min(179, mean_hsv[0] + hue_tolerance), 
                                         min(255, mean_hsv[1] + sat_tolerance), 
                                         min(255, mean_hsv[2] + val_tolerance)])
            
            self.calibrated = True
            self.calibrated = True
            print(f"Calibrado por Area! Cor Media: {mean_hsv}")

    def load_preset(self, preset_name):
        presets = {
            "Blue Projectile": {
                "lower": np.array([100, 150, 150]),
                "upper": np.array([130, 255, 255])
            },
            "Red Projectile": { # Exemplo
                "lower": np.array([0, 150, 150]),
                "upper": np.array([10, 255, 255])
            }
        }
        if preset_name in presets:
            self.lower_color = presets[preset_name]["lower"]
            self.upper_color = presets[preset_name]["upper"]
            self.calibrated = True
            print(f"Preset Carregado: {preset_name}")

    def _calibrate_from_pixel(self, x, y):
        # Pegar area 5x5 para facilitar o clique
        # Garante que não sai da imagem
        h, w, _ = self.frame_current.shape
        y_min = max(0, y - 2)
        y_max = min(h, y + 3)
        x_min = max(0, x - 2)
        x_max = min(w, x + 3)
        
        roi = self.frame_current[y_min:y_max, x_min:x_max]
        if roi.size == 0: return

        # Media da area clicada
        avg_bgr = np.mean(roi, axis=(0,1))
        pixel = np.uint8([[avg_bgr]])
        hsv_pixel = cv2.cvtColor(pixel, cv2.COLOR_BGR2HSV)[0][0]
        
        hue_tolerance = 10
        sat_tolerance = 50
        val_tolerance = 50
        
        self.lower_color = np.array([max(0, hsv_pixel[0] - hue_tolerance), 
                                     max(0, hsv_pixel[1] - sat_tolerance), 
                                     max(0, hsv_pixel[2] - val_tolerance)])
        
        self.upper_color = np.array([min(179, hsv_pixel[0] + hue_tolerance), 
                                     min(255, hsv_pixel[1] + sat_tolerance), 
                                     min(255, hsv_pixel[2] + val_tolerance)])
        
        self.calibrated = True
        print(f"Cor Calibrada (Clique)! HSV: {hsv_pixel} | Faixa: {self.lower_color} - {self.upper_color}")

    # ... (create_tracker, select_game_area, select_brawler logic remains same) ...
    # Integrating run loop updates in the same block for atomicity if needed, 
    # but I will split if too large. 
    # Let's target the exact methods to replace: _calibrate_from_pixel and add calibrate_from_roi 
    # and update run loop.

    # Replacing _calibrate_from_pixel completely.
    # Adding calibrate_from_roi before click_event.

    # To be safe, I will replace EVERYTHING from click_event down to the end of run,
    # because I need to insert calibrate_from_roi and update run.
    
    # Wait, replace_file_content is better with specific blocks.
    # Let's do two blocks if possible or one large one.
    # The file is small enough that replacing from `click_event` to `run` is okay.

    def click_event(self, event, x, y, flags, param):
        """Captura o clique do mouse para calibração de cor."""
        if event == cv2.EVENT_LBUTTONDOWN and not self.calibrated and self.frame_current is not None:
             self._calibrate_from_pixel(x, y)

    # ...



    def create_tracker(self):
        try:
            return cv2.TrackerCSRT_create()
        except AttributeError:
            pass
        try:
            return cv2.legacy.TrackerCSRT_create()
        except AttributeError:
            pass
        try:
            return cv2.TrackerMIL_create()
        except AttributeError:
            return None

    def select_game_area(self):
        # Se for vídeo, não precisa selecionar área da tela
        if self.cap:
            return True

        print("\n" + "="*50)
        print(" PREPARE-SE! EM 5 SEGUNDOS VOU TIRAR UM PRINT DA TELA.")
        print(" MINIMIZE ESTA JANELA E ABRA O JOGO (BLUESTACKS).")
        print(" DEPOIS QUE A TELA CONGELAR, DESENHE O RETANGULO NO JOGO.")
        print(" APERTE 'ENTER' PARA CONFIRMAR A SELECAO.")
        print("="*50 + "\n")
        
        for i in range(5, 0, -1):
            print(f"Capturando em {i}...")
            time.sleep(1)
            
        screenshot = self.sct.grab(self.monitor)
        img = np.array(screenshot)
        img = cv2.cvtColor(img, cv2.COLOR_BGRA2BGR)
        
        r = cv2.selectROI("Selecione a Area do Jogo", img, fromCenter=False, showCrosshair=True)
        cv2.destroyWindow("Selecione a Area do Jogo")
        
        if r[2] > 0 and r[3] > 0:
            self.game_area = {"top": self.monitor["top"] + r[1], "left": self.monitor["left"] + r[0], "width": r[2], "height": r[3]}
            return True
        return False

    def detect_health_bar(self, frame):
        """Tenta detectar a barra de vida VERDE do jogador automaticamente."""
        # Converter para HSV
        hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
        
        # Cor aproximada da barra de vida (Verde Brilhante/Limão)
        # H: 35-85, S: >100, V: >100
        lower_green = np.array([40, 150, 150])
        upper_green = np.array([80, 255, 255])
        
        mask = cv2.inRange(hsv, lower_green, upper_green)
        
        # Melhorar mascara
        mask = cv2.dilate(mask, None, iterations=2)
        mask = cv2.erode(mask, None, iterations=1)
        
        contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        
        best_cnt = None
        max_area = 0
        
        # Centro da tela (jogador geralmente esta no meio)
        h, w = frame.shape[:2]
        center_x, center_y = w // 2, h // 2
        
        for cnt in contours:
            area = cv2.contourArea(cnt)
            x, y, cw, ch = cv2.boundingRect(cnt)
            
            # Filtros de Formato (Barra de vida é larga e fina)
            aspect_ratio = cw / float(ch)
            
            # Deve ser retangular (>3x1) e tamanho razoavel
            if area > 200 and aspect_ratio > 2.5:
                # Priorizar o que estiver mais perto do centro ou maior
                # Vamos simplificar pegando o MAIOR contour verde valido
                if area > max_area:
                    max_area = area
                    best_cnt = cnt
        
        if best_cnt is not None:
            x, y, w, h = cv2.boundingRect(best_cnt)
            # Expandir um pouco para pegar o nome e garantir rastreamento estavel
            padding = 10
            return (max(0, x-padding), max(0, y-padding), w+2*padding, h+2*padding)
        
        return None

    def select_brawler(self, frame):
        # Tentar detectar automaticamente primeiro
        print("Tentando detectar barra de vida...")
        auto_bbox = self.detect_health_bar(frame)
        
        if auto_bbox:
            print(f"Barra de Vida Detectada! {auto_bbox}")
            self.bbox = auto_bbox
            self.tracker = self.create_tracker()
            if self.tracker:
                self.tracker.init(frame, self.bbox)
                self.tracking_active = True
                print("Rastreamento AUTOMATICO Iniciado!")
                return # Sucesso!

        # Se falhar, manual
        print("Detecção automatica falhou. Por favor selecione manualmente.")
        r = cv2.selectROI("Selecione o Brawler (MANUAL)", frame, fromCenter=False, showCrosshair=True)
        cv2.destroyWindow("Selecione o Brawler (MANUAL)")
        
        if r[2] > 0 and r[3] > 0:
            self.bbox = r
            self.tracker = self.create_tracker()
            if self.tracker:
                self.tracker.init(frame, self.bbox)
                self.tracking_active = True
                print("Rastreamento Iniciado. Pressione 'C' (no jogo) ou CLIQUE (no video) para calibrar!")

    def process_frame(self, read_new=True):
        if self.cap:
            if read_new:
                ret, frame = self.cap.read()
                if not ret:
                    print("Fim do vídeo ou erro de leitura.")
                    self.cap.set(cv2.CAP_PROP_POS_FRAMES, 0) # Loop video
                    return
            else:
                # Usa o frame atual se estiver pausado
                if self.frame_current is None: return
                frame = self.frame_current.copy() # Cópia para não sujar o original com desenhos a cada loop
        elif self.game_area:
            screenshot = self.sct.grab(self.game_area)
            frame = np.array(screenshot)
            frame = cv2.cvtColor(frame, cv2.COLOR_BGRA2BGR)
        else:
            return

        if read_new: # Só atualiza o buffer se for frame novo
            self.frame_current = frame.copy()
        
        # Se estiver pausado (read_new=False), usamos uma copia para desenhar em cima sem estragar o buffer
        display_frame = frame if read_new else frame.copy()

        # UI: Selecionar Brawler
        if not self.tracking_active and not self.selecting_roi:
             self.select_brawler(display_frame)
             self.selecting_roi = False 
             cv2.namedWindow("Rastreador de Brawler", cv2.WND_PROP_TOPMOST)
             cv2.setWindowProperty("Rastreador de Brawler", cv2.WND_PROP_TOPMOST, 1)
             cv2.setMouseCallback("Rastreador de Brawler", self.click_event)

        if not self.tracking_active:
             return
             
        # Manter janela no topo
        if not self.cap: 
            cv2.setWindowProperty("Rastreador de Brawler", cv2.WND_PROP_TOPMOST, 1)

        # 1. Rastrear Brawler
        success, bbox = self.tracker.update(display_frame)
        if success:
            self.bbox = bbox
            x, y, w, h = [int(v) for v in bbox]
            cv2.rectangle(display_frame, (x, y), (x + w, y + h), (0, 255, 0), 2)
        
        # 2. Detectar Tiros
        if not self.calibrated:
            text = "PAUSADO: CLIQUE NO TIRO" if not read_new else "TECLA 'ESPACO' PARA PAUSAR E CALIBRAR"
            cv2.putText(display_frame, text, (10, 50), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 255, 255), 2)
            cv2.imshow("Rastreador de Brawler", display_frame)
            if self.cap and read_new: time.sleep(0.1) 
            return

        hsv = cv2.cvtColor(display_frame, cv2.COLOR_BGR2HSV)
        mask = cv2.inRange(hsv, self.lower_color, self.upper_color)
        
        mask = cv2.erode(mask, None, iterations=1)
        mask = cv2.dilate(mask, None, iterations=2)
        
        contours, _ = cv2.findContours(mask.copy(), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        
        current_centroids = []
        for cnt in contours:
            area = cv2.contourArea(cnt)
            if 50 < area < 3000: 
                x, y, w, h = cv2.boundingRect(cnt)
                
                if success:
                    bx, by, bw, bh = [int(v) for v in self.bbox]
                    cx, cy = x + w//2, y + h//2
                    if bx <= cx <= bx + bw and by <= cy <= by + bh:
                        continue
                
                current_centroids.append((x + w//2, y + h//2))
                cv2.rectangle(display_frame, (x, y), (x + w, y + h), (255, 0, 0), 2)

        # 3. Contagem (Somente se o video estiver rodando)
        if read_new:
            # Centro do Brawler
            bx, by, bw, bh = [int(v) for v in self.bbox] if self.bbox else (0,0,0,0)
            brawler_cx, brawler_cy = bx + bw//2, by + bh//2

            for cx, cy in current_centroids:
                is_new = True
                
                # Verificar se ja existe no historico (mesmo tiro se movendo)
                for prev_cx, prev_cy in self.bullet_history:
                    dist = np.hypot(cx - prev_cx, cy - prev_cy)
                    if dist < 40:
                        is_new = False
                        break
                
                if is_new:
                    # PROXIMITY FILTER: Só conta se nasceu PERTO do Brawler
                    # Distancia do centro do Brawler ate o tiro
                    dist_to_brawler = np.hypot(cx - brawler_cx, cy - brawler_cy)
                    
                    # Raio de aceitacao: ~100px (ajustavel conforme tamanho do brawler)
                    if dist_to_brawler < 120: 
                        self.shots_fired += 1
                        cv2.circle(frame, (cx, cy), 10, (0, 0, 255), -1) # Vermelho solido = NOVO TIRO
                        print(f"Tiro Detectado! Distancia: {dist_to_brawler:.1f}")
                    else:
                        # Tiro detectado longe (provavelmente inimigo ou ruido)
                        cv2.circle(frame, (cx, cy), 5, (255, 0, 0), 1) # Azul vazio = Ignorado
            
            self.bullet_history = current_centroids # Atualiza historico apenas se rodando


        # Desenhar marcadores de tiro no frame atual (mesmo pausado)
        cv2.putText(display_frame, f"Tiros: {self.shots_fired}", (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 255), 2)
        
        # Se pausado, mostrar máscara para ajudar
        if not read_new:
             cv2.imshow("Mascara (Debug)", mask)

        cv2.imshow("Rastreador de Brawler", display_frame)
        
        if self.cap and read_new:
            time.sleep(0.03)

    def run(self):
        # Passo 1: Selecionar Área do Jogo
        if not self.select_game_area():
            print("Nenhuma area de jogo selecionada. Saindo.")
            return

        # Passo 2: Loop Principal
        if self.cap:
             ret, initial_frame = self.cap.read()
             if ret:
                 self.frame_current = initial_frame # Inicializa frame_current
                 self.select_brawler(initial_frame)
             else:
                 print("Erro ao ler video.")
                 return
        else:
            initial_frame = np.array(self.sct.grab(self.game_area))
            initial_frame = cv2.cvtColor(initial_frame, cv2.COLOR_BGRA2BGR)
            self.frame_current = initial_frame
            self.select_brawler(initial_frame)

        print("COMANDOS:")
        print(" [ESPAÇO] - Pausar/Despausar Video")
        print(" [S] - Selecionar Tiro (Desenhar caixa)")
        print(" [C] ou [CLIQUE] - Calibrar")
        print(" [B] - Carregar Preset AZUL (Tiro Padrao)")
        print(" [Q] - Sair")
        
        while True:
            # Se não estiver pausado OU se for captura de tela (que não pausa), lê novo frame
            should_read_new = (not self.paused)
            if not self.cap: should_read_new = True
            
            self.process_frame(read_new=should_read_new)

            key = cv2.waitKey(30 if self.cap and not self.paused else 30) & 0xFF
            
            if key == ord('q'):
                break
            elif key == 32: # Espaço
                self.paused = not self.paused
                status = "PAUSADO" if self.paused else "EXECUTANDO"
                print(f"Video {status}")
            elif key == ord('s') or key == ord('S'):
                if self.frame_current is not None:
                    self.paused = True 
                    self.calibrate_from_roi(self.frame_current)
                    self.paused = True # Mantem pausado para conferencia
            elif key == ord('b') or key == ord('B'):
                 self.load_preset("Blue Projectile")
        
        cv2.destroyAllWindows()

if __name__ == "__main__":
    print("--- BRAWLER TRACKER ---")
    print("Dica: Você pode arrastar um arquivo de video para ca.")
    default_video = r"C:\Users\Guilherme R\Downloads\Gravando 2026-02-07 110357.mp4"
    
    choice = input(f"Digite o caminho do video (ENTER para usar: {os.path.basename(default_video)}): ").strip()
    # Remove aspas caso o usuario copie o caminho como "C:\..."
    choice = choice.replace('"', '').replace("'", "")
    
    video = choice if choice else default_video
    tracker = BrawlerTracker(video)
    tracker.run()
