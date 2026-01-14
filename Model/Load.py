import json
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document
from langchain_ollama import OllamaEmbeddings
from langchain_qdrant import QdrantVectorStore
from qdrant_client import QdrantClient
from qdrant_client.models import VectorParams, Distance
from groq import Groq
import ijson



Qdranturl=""
Qdrantapi_key=""
collection_name=""
groq_apikey=""

DataPath=r""


def load_chunk(start, end):
    docs = []
    with open("websitescrap.jsonl", "r", encoding="utf-8") as f:
        for i, line in enumerate(f):

            if i < start:
                continue
            if i >= end:
                break

            page = json.loads(line)

            txt = page.get("text", "")
            paras = page.get("paragraphs", [])
            lis = page.get("listItems", [])
            combined = txt + " ".join(paras) + " ".join(lis)

            if len(combined.strip()) > 80:
                splitter = RecursiveCharacterTextSplitter(
                    chunk_size=1000,
                    chunk_overlap=100
                )
                parts = splitter.split_text(combined)
                docs.extend([Document(page_content=p) for p in parts])

    print("Total Chunks:", len(docs))
    return docs


def uploadchunk(start,end):
    docs = load_chunk(start, end)
    embeddings = OllamaEmbeddings(
    model="nomic-embed-text",
)
    client = QdrantClient(url=Qdranturl,api_key=Qdrantapi_key)
    if not client.collection_exists(collection_name):
        client.create_collection(
        collection_name=collection_name,
        vectors_config=VectorParams(size=768, distance=Distance.COSINE),
        )
        print("New collection is created to the Qdrant!")
    
    else:
        print("Collection exist only add Data")
    qdrant = QdrantVectorStore(
            client=client,
            collection_name=collection_name,
            embedding=embeddings,
        )
    
    batch = docs[start:end]
    print(f"\nUploading documents {start} → {end} (Total={len(batch)})\n")

    for i, doc in enumerate(batch):
        print(f"Uploading doc {i+1}/{len(batch)}...")
        qdrant.add_documents([doc])

    print("\n✅ Upload Completed!")

def chat_rag(question):
    embeddings = OllamaEmbeddings(model="nomic-embed-text")

    qdrant = QdrantVectorStore.from_existing_collection(
    embedding=embeddings,
    collection_name=collection_name,
    url=Qdranturl,
    api_key=Qdrantapi_key
    )
    results = qdrant.similarity_search(
    question, k=3
    )
    context="\n\n".join([doc.page_content for doc in results])
    groq_client = Groq(api_key=groq_apikey)
    prompt = f"""
    You are a knowledgeable college assistant.
    Use ONLY the context below to answer.

    Question:
    {question}

    Context:
    {context}

    Final Answer:
    """
    
    response = groq_client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}]
    )

    answer = response.choices[0].message.content
    print("\n AI Response:\n", answer)

print("\n========= RAG SYSTEM =========")
print("1. Upload a chunk batch")
print("2. Ask a question")
choice = input("Choose 1 or 2: ")

if choice == "1":
    s = int(input("Start index: "))
    e = int(input("End index: "))
    uploadchunk(s, e)

elif choice == "2":
    q = input("Ask your question: ")
    chat_rag(q)

else:
    print("Invalid choice.")





