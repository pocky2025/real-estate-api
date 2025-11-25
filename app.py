from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from crawler import run_crawler

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],     # Netlify 프론트엔드 접근 허용
    allow_methods=["*"],
    allow_headers=["*"],
)

# 요청 받을 모델
class CrawlerInput(BaseModel):
    tp: str
    addr: str
    sido: str
    sigungu: str
    road: str
    bldg: str

@app.post("/api/crawl")
def crawl(data: CrawlerInput):
    result = run_crawler(
        data.tp,
        data.addr,
        data.sido,
        data.sigungu,
        data.road,
        data.bldg
    )
    return {"status": "success", "data": result}

@app.get("/")
def home():
    return {"message": "FastAPI server running"}
