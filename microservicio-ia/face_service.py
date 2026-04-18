import numpy as np
from deepface import DeepFace
import base64
import cv2

MODEL_NAME = "Facenet512"
DETECTOR = "opencv"
THRESHOLD = 0.55

# ✅ PRECALENTAR EL MODELO UNA SOLA VEZ AL ARRANCAR
print("⏳ Cargando modelo Facenet512 en memoria...")
DeepFace.build_model(MODEL_NAME)
print("✅ Modelo cargado y listo en RAM")

def base64_to_image(base64_str: str):
    if "," in base64_str:
        base64_str = base64_str.split(",")[1]
    import base64 as b64
    img_bytes = b64.b64decode(base64_str)
    img_array = np.frombuffer(img_bytes, np.uint8)
    img = cv2.imdecode(img_array, cv2.IMREAD_COLOR)
    if img is None:
        raise ValueError("No se pudo decodificar la imagen")
    return img

def resize_imagen(img, max_width=640, max_height=480):
    """✅ Reduce la imagen antes de procesar para mayor velocidad"""
    h, w = img.shape[:2]
    if w > max_width or h > max_height:
        scale = min(max_width / w, max_height / h)
        nuevo_w = int(w * scale)
        nuevo_h = int(h * scale)
        img = cv2.resize(img, (nuevo_w, nuevo_h), interpolation=cv2.INTER_AREA)
    return img

def validar_rostro(img) -> dict:
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
    rostros = face_cascade.detectMultiScale(gray, scaleFactor=1.05, minNeighbors=4, minSize=(80, 80))

    if len(rostros) == 0:
        return {"valido": False, "mensaje": "No se detectó ningún rostro. Asegúrese de tener buena iluminación y mirar directo a la cámara"}

    if len(rostros) > 1:
        rostros = sorted(rostros, key=lambda r: r[2]*r[3], reverse=True)

    (x, y, w, h) = rostros[0]
    rostro_gray = gray[y:y+h, x:x+w]

    eye_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_eye.xml")
    ojos = eye_cascade.detectMultiScale(rostro_gray, scaleFactor=1.05, minNeighbors=2)

    if len(ojos) < 2:
        return {"valido": False, "mensaje": "No se detectaron los ojos. Por favor quítese los lentes oscuros o la gorra"}

    brillo = np.mean(rostro_gray)
    if brillo < 40:
        return {"valido": False, "mensaje": "La imagen está muy oscura, busque mejor iluminación"}
    if brillo > 230:
        return {"valido": False, "mensaje": "La imagen está muy iluminada, evite luz directa en el rostro"}

    return {"valido": True, "mensaje": "Rostro válido"}


def get_embedding(base64_img: str) -> list:
    img = base64_to_image(base64_img)
    img = resize_imagen(img)  # ✅ redimensionar

    validacion = validar_rostro(img)
    if not validacion["valido"]:
        raise ValueError(validacion["mensaje"])

    result = DeepFace.represent(
        img_path=img,
        model_name=MODEL_NAME,
        detector_backend=DETECTOR,  # ✅ opencv en vez de retinaface (mucho más rápido)
        enforce_detection=True,
    )
    return result[0]["embedding"]


def compare_1v1(base64_img1: str, base64_img2_or_embedding) -> dict:
    img1 = base64_to_image(base64_img1)
    img1 = resize_imagen(img1)  # ✅ redimensionar

    validacion = validar_rostro(img1)
    if not validacion["valido"]:
        raise ValueError(validacion["mensaje"])

    embedding1 = DeepFace.represent(
        img_path=img1,
        model_name=MODEL_NAME,
        detector_backend=DETECTOR,
        enforce_detection=True,
    )[0]["embedding"]

    if isinstance(base64_img2_or_embedding, list):
        embedding2 = base64_img2_or_embedding
    else:
        img2 = base64_to_image(base64_img2_or_embedding)
        img2 = resize_imagen(img2)  # ✅ redimensionar
        embedding2 = DeepFace.represent(
            img_path=img2,
            model_name=MODEL_NAME,
            detector_backend=DETECTOR,
            enforce_detection=True,
        )[0]["embedding"]

    e1 = np.array(embedding1)
    e2 = np.array(embedding2)
    similitud = float(np.dot(e1, e2) / (np.linalg.norm(e1) * np.linalg.norm(e2)))

    return {
        "coincide": similitud >= THRESHOLD,
        "similitud": round(similitud, 4),
        "umbral": THRESHOLD,
    }


def compare_1vN(base64_img: str, embeddings_bd: list) -> dict:
    img = base64_to_image(base64_img)
    img = resize_imagen(img)  # ✅ redimensionar

    validacion = validar_rostro(img)
    if not validacion["valido"]:
        raise ValueError(validacion["mensaje"])

    embedding_nuevo = DeepFace.represent(
        img_path=img,
        model_name=MODEL_NAME,
        detector_backend=DETECTOR,
        enforce_detection=True,
    )[0]["embedding"]

    e1 = np.array(embedding_nuevo)

    for item in embeddings_bd:
        e2 = np.array(item["embedding"])
        similitud = float(np.dot(e1, e2) / (np.linalg.norm(e1) * np.linalg.norm(e2)))
        if similitud >= THRESHOLD:
            return {
                "duplicado": True,
                "usuario_id": item["usuario_id"],
                "similitud": round(similitud, 4),
            }

    return {
        "duplicado": False,
        "usuario_id": None,
        "similitud": 0,
    }

