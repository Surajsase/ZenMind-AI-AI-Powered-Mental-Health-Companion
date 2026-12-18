import uvicorn
import os

if __name__ == "__main__":
    print("Starting ZenMind AI Backend...")

    print("Frontend available at: file:///" + os.path.abspath("chatbot-ui/index.html"))
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
