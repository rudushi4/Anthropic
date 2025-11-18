from fastapi import FastAPI
from pydantic import BaseModel
from api_compat import process_request

app = FastAPI()

class Request(BaseModel):
    model_name: str
    input_data: dict

@app.post("/process")
def process(request: Request):
    return process_request(request.model_name, request.input_data)
