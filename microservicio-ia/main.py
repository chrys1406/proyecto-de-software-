from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import os
from dotenv import load_dotenv
from face_service import get_embedding, compare_1v1, compare_1vN
import numpy as np
from face_service import get_embedding, compare_1v1, compare_1vN, THRESHOLD



load_dotenv()

app = FastAPI(title="Microservicio IA - Reconocimiento Facial", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class ImageRequest(BaseModel):
    imagen: str  # base64

class Compare1v1Request(BaseModel):
    imagen: str        # base64 de la foto nueva
    embedding: list    # embedding guardado en BD

class Compare1vNRequest(BaseModel):
    imagen: str              # base64 de la foto nueva
    embeddings_bd: list      # lista de {usuario_id, embedding}

@app.get("/")
def root():
    return {"mensaje": "Microservicio IA corriendo ✅", "modelo": "ArcFace"}

@app.post("/extract-embeddings")
async def extract_embeddings(body: ImageRequest):
    """Extrae embedding de una foto — usado en el registro"""
    try:
        embedding = get_embedding(body.imagen)
        return {
            "success": True,
            "embedding": embedding,
            "dimensiones": len(embedding),
        }
    except ValueError as e:
        raise HTTPException(status_code=400, detail=f"No se detectó rostro: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al procesar imagen: {str(e)}")

@app.post("/compare-1v1")
async def compare_one_vs_one(body: Compare1v1Request):
    """Compara foto nueva vs embedding guardado — usado al votar"""
    try:
        resultado = compare_1v1(body.imagen, body.embedding)
        return resultado
    except ValueError as e:
        raise HTTPException(status_code=400, detail=f"No se detectó rostro: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al comparar: {str(e)}")

@app.post("/compare-1vN")
async def compare_one_vs_all(body: Compare1vNRequest):
    """Compara foto nueva vs todos los embeddings — usado en registro para detectar duplicados"""
    try:
        resultado = compare_1vN(body.imagen, body.embeddings_bd)
        return resultado
    except ValueError as e:
        raise HTTPException(status_code=400, detail=f"No se detectó rostro: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al comparar: {str(e)}")
    

class Compare1vNEmbeddingRequest(BaseModel):
    embedding_nuevo: list
    embeddings_bd: list

@app.post("/compare-1vN-embedding")
async def compare_embedding_vs_all(body: Compare1vNEmbeddingRequest):
    try:
        print("👉 embedding_nuevo tipo:", type(body.embedding_nuevo), "len:", len(body.embedding_nuevo))
        print("👉 embeddings_bd cantidad:", len(body.embeddings_bd))
        if body.embeddings_bd:
            print("👉 primer embedding tipo:", type(body.embeddings_bd[0].get("embedding")))
        e1 = np.array(body.embedding_nuevo)
        for item in body.embeddings_bd:
            e2 = np.array(item["embedding"])
            similitud = float(np.dot(e1, e2) / (np.linalg.norm(e1) * np.linalg.norm(e2)))
            if similitud >= THRESHOLD:
                return {
                    "duplicado": True,
                    "usuario_id": item["usuario_id"],
                    "similitud": round(similitud, 4),
                }
        return {"duplicado": False, "usuario_id": None, "similitud": 0}
    except Exception as e:
        print("❌ ERROR en compare-1vN-embedding:", str(e))
        raise HTTPException(status_code=500, detail=str(e))