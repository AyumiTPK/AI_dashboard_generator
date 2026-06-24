from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path
import uuid
import pandas as pd

app = FastAPI(
    title="AI Dashboard Generator"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_DIR = Path("data")
DATA_DIR.mkdir(exist_ok=True)

def get_file_path(file_id: str):
    return DATA_DIR / f"{file_id}.csv"

@app.get("/")
def root():
    return {
        "message": "AI Dashboard Generator API running"
    }

@app.post("/upload")
async def upload_csv(file: UploadFile = File(...)):

    file_id = str(uuid.uuid4())

    file_path = DATA_DIR / f"{file_id}.csv"

    content = await file.read()

    with open(file_path, "wb") as f:
        f.write(content)

    return {
        "file_id": file_id,
        "filename": file.filename
    }

@app.get("/dataset/{file_id}")
def get_dataset(file_id: str):

    file_path = get_file_path(file_id)

    if not file_path.exists():
        return {
            "error": "Dataset not found"
        }

    df = pd.read_csv(file_path)

    return {
        "columns": df.columns.tolist(),
        "dtypes": df.dtypes.astype(str).to_dict(),
        "rows": len(df),
        "preview": df.head(5).to_dict(orient="records"),
        "statistics": df.describe().to_dict()
    }
    
@app.get("/generate-dashboard/{file_id}")
def generate_dashboard(file_id: str):

    path = f"data/{file_id}.csv"
    df = pd.read_csv(path)

    numeric_cols = df.select_dtypes(include=["int64", "float64"]).columns

    df["index"] = range(len(df))
    charts = []

    for col in numeric_cols[:3]:  # limit for MVP
        charts.append({
            "type": "line",
            "x": df["index"].tolist(),
            "y": df[col].tolist()
        })

    return {
        "charts": charts,
        "insights": [
            f"Detected {len(numeric_cols)} numeric signals"
        ]
    }