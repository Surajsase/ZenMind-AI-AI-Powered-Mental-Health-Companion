import chromadb
from chromadb.utils import embedding_functions
import os
from datetime import datetime

class MemoryService:
    def __init__(self, db_path="./data/chroma_db"):
        self.client = chromadb.PersistentClient(path=db_path)
        # Use default embedding function or a specific one
        self.collection = self.client.get_or_create_collection(
            name="user_memories",
            metadata={"hnsw:space": "cosine"}
        )

    def add_memory(self, user_id: str, content: str, emotional_tag: str):
        """Adds a summarized memory snippet to the vector store."""
        memory_id = f"mem_{user_id}_{int(datetime.utcnow().timestamp())}"
        self.collection.add(
            documents=[content],
            metadatas=[{"user_id": user_id, "emotional_tag": emotional_tag, "timestamp": datetime.utcnow().isoformat()}],
            ids=[memory_id]
        )

    def get_relevant_memories(self, user_id: str, query: str, limit: int = 3):
        """Retrieves top-k relevant memories for a user based on current query."""
        results = self.collection.query(
            query_texts=[query],
            where={"user_id": user_id},
            n_results=limit
        )
        return results['documents'][0] if results['documents'] else []

    def delete_all_user_memories(self, user_id: str):
        """Safety/Privacy feature: Delete all memories for a user."""
        self.collection.delete(where={"user_id": user_id})

# Global instance
memory_service = MemoryService()
