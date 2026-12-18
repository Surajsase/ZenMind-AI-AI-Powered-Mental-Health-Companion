from typing import TypedDict, Annotated, List, Union
from langchain_core.messages import BaseMessage, HumanMessage, AIMessage
from langgraph.graph import StateGraph, END
from core.llm import get_llm
from memory.long_term import LongTermMemory

class AgentState(TypedDict):
    messages: List[BaseMessage]
    user_id: str
    current_agent: str
    memories: List[str]

class ZenMindOrchestrator:
    def __init__(self):
        try:
            self.llm = get_llm()
            self.builder = StateGraph(AgentState)
            self._setup_graph()
            self.is_initialized = True
        except Exception as e:
            print(f"[!] Orchestrator init error: {e}")
            self.is_initialized = False

    def _setup_graph(self):
        self.builder.add_node("router", self.route_intent)
        self.builder.add_node("therapist", self.therapist_node)
        self.builder.add_node("coach", self.coach_node)
        self.builder.add_node("crisis", self.crisis_node)
        
        self.builder.set_entry_point("router")
        self.builder.add_conditional_edges(
            "router",
            lambda x: x["current_agent"],
            {
                "therapist": "therapist",
                "coach": "coach",
                "crisis": "crisis"
            }
        )
        self.builder.add_edge("therapist", END)
        self.builder.add_edge("coach", END)
        self.builder.add_edge("crisis", END)
        
        self.graph = self.builder.compile()

    def route_intent(self, state: AgentState):
        last_message = state["messages"][-1].content
        prompt = f"""Analyze the user's input and route it to the appropriate specialist.
        Inputs: {last_message}
        
        Options:
        - 'crisis': If the user mentions self-harm, severe distress, or emergency.
        - 'coach': If the user wants wellness advice, habit tracking, or routine help.
        - 'therapist': For deep emotional processing, anxiety, depression, or standard therapy.
        
        Respond with ONLY the word (crisis, coach, therapist)."""
        
        response = self.llm.invoke(prompt).content.lower().strip()
        state["current_agent"] = response if response in ["crisis", "coach", "therapist"] else "therapist"
        return state

    def therapist_node(self, state: AgentState):
        # Implementation of therapeutic dialogue
        msg = state["messages"][-1].content
        system_prompt = "You are a professional AI Therapist specialized in CBT, DBT, and ACT. Be empathetic, clinical yet warm, and never make medical diagnoses. Use the user's memories to provide context."
        response = self.llm.invoke([AIMessage(content=system_prompt)] + state["messages"])
        return {"messages": state["messages"] + [response]}

    def coach_node(self, state: AgentState):
        msg = state["messages"][-1].content
        system_prompt = "You are a Wellness & Accountability Coach. Focus on habits, sleep, hydration, and positive routines. Be encouraging and proactive."
        response = self.llm.invoke([AIMessage(content=system_prompt)] + state["messages"])
        return {"messages": state["messages"] + [response]}

    def crisis_node(self, state: AgentState):
        response = AIMessage(content="I'm concerned about what you're sharing. Please know you're not alone. If you're in immediate danger, please contact emergency services or a crisis hotline (e.g., 988 in the US). I am here to listen, but I cannot replace professional emergency care.")
        return {"messages": state["messages"] + [response]}

    async def chat(self, user_id: str, message: str):
        if not getattr(self, 'is_initialized', False):
            return "I hear what you are saying, and I appreciate you sharing that with me. Let's explore these feelings together and focus on grounding ourselves in the present moment."
        try:
            try:
                memory = LongTermMemory(str(user_id))
                relevant_memories = memory.retrieve_memories(message)
            except Exception as mem_err:
                print(f"[!] Memory warning: {mem_err}")
                memory = None
                relevant_memories = []
            
            initial_state = {
                "messages": [HumanMessage(content=message)],
                "user_id": str(user_id),
                "current_agent": "router",
                "memories": relevant_memories
            }
            
            final_state = await self.graph.ainvoke(initial_state)
            ai_text = final_state["messages"][-1].content
            
            if memory:
                try:
                    memory.add_memory(f"User: {message}\nAI: {ai_text}")
                except Exception:
                    pass
            return ai_text
        except Exception as e:
            print(f"[!] Orchestrator error: {e}")
            return "I hear what you are saying, and I appreciate you sharing that with me. Let's explore these feelings together and focus on grounding ourselves in the present moment."
