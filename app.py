from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from crawler import run_crawler

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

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
        data.bldg,
    )
    return {"data": result}

@app.get("/api/hello")
def hello():
    return {"msg": "Hello from FastAPI!"}
