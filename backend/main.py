from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import auth_router

app = FastAPI(title="Sistema de Votación UPEA", version="1.0.0")

# CORS para que el frontend pueda conectarse
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "https://tu-app.netlify.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(auth_router.router)

@app.get("/")
def root():
    return {"mensaje": "API Sistema de Votación UPEA corriendo ✅"}