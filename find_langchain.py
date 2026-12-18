import pkgutil
import importlib
import sys

def find_conversation_chain():
    print("Searching for ConversationChain...")
    for module in pkgutil.walk_packages():
        if 'langchain' in module.name:
            try:
                m = importlib.import_module(module.name)
                if hasattr(m, 'ConversationChain'):
                    print(f"FOUND: {module.name}")
                    return True
            except:
                pass
    return False

if __name__ == "__main__":
    if not find_conversation_chain():
        print("Not found anywhere in langchain packages.")
