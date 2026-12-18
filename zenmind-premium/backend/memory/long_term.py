import chromadb
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import SentenceTransformerEmbeddings
import os

class LongTermMemory:
    def __init__(self, user_id: str):
        self.user_id = user_id
        self.persist_directory = f"./data/memory/{user_id}"
        os.makedirs(self.persist_directory, exist_ok=True)
        
        self.embeddings = SentenceTransformerEmbeddings(model_name="all-MiniLM-L6-v2")
        self.vector_store = Chroma(
            persist_directory=self.persist_directory,
            embedding_function=self.embeddings,
            collection_name="user_memories"
        )

    def add_memory(self, content: str, metadata: dict = None):
        self.vector_store.add_texts(
            texts=[content],
            metadatas=[metadata] if metadata else [{"type": "general"}]
        )

    def retrieve_memories(self, query: str, k: int = 5):
        docs = self.vector_store.similarity_search(query, k=k)
        return [doc.page_content for doc in docs]

    def summarize_memories(self):
        # This would be called periodically to condense old memories
        pass
