from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from langchain_ollama import OllamaEmbeddings
from langchain_qdrant import QdrantVectorStore
from pydantic import BaseModel
from groq import Groq

Qdranturl=""
Qdrantapi_key=""
collection_name=""
groq_apikey=""

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_headers=["*"],
    allow_methods=["*"]
)

# ✅ Correct Pydantic model
class UserQuery(BaseModel):
    message: str


embeddings = OllamaEmbeddings(model="nomic-embed-text")
qdrant = QdrantVectorStore.from_existing_collection(
    embedding=embeddings,
    collection_name=collection_name,
    url=Qdranturl,
    api_key=Qdrantapi_key
)
groq_client = Groq(api_key=groq_apikey)


@app.post("/chats")
def chat(data: UserQuery):
    user_q = data.message

    results = qdrant.similarity_search(user_q, k=3)
    context = "\n\n".join([doc.page_content for doc in results])

    prompt = f"""
You are a helpful and knowledgeable **College Virtual Assistant**.

Your job is to answer questions ONLY using the provided context.
Do not guess or generate unrelated answers.

STRICT RULES:
- Answer only using context from the college data.
- If the answer is not in the context, say: "The information is not available in the college database."
- Use simple, clear language.
- Stay professional and friendly.
- Never talk about food, restaurant items, menus, or unrelated topics.

User Question:
{user_q}

Context (College Data):
{context}

Final Answer:
"""


    response = groq_client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}]
    )

    answer = response.choices[0].message.content
    return {"reply": answer}