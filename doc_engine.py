import os
from llama_index.core import VectorStoreIndex, SimpleDirectoryReader
from llama_index.llms.groq import Groq

# LLM मॉडेल सेट करणे (Groq Llama-3 वापरून)
llama_llm = Groq(model="llama-3.3-70b-versatile", api_key=os.getenv("GROQ_API_KEY"))


# 'data' फोल्डरमधील डॉक्युमेंट्स लोड करणे
documents = SimpleDirectoryReader("data").load_data()

# माहितीचा इंडेक्स (Index) तयार करणे
index = VectorStoreIndex.from_documents(documents)

query_engine = index.as_query_engine(llm = llama_llm)

def query_document(user_query: str) -> str:
    return str(query_engine.query(user_query))
