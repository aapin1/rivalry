import os
import json
from anthropic import Anthropic

class CompetitorAgent:
    def __init__(self):
        api_key = os.getenv("ANTHROPIC_API_KEY")
        self.client = Anthropic(api_key=api_key) if api_key else None
    
    def decide_response(
        self,
        your_price: float,
        competitor_price: float,
        your_market_share: float,
        competitor_market_share: float,
        price_change_percent: float
    ) -> dict:
        if not self.client:
            return self._fallback_decision(price_change_percent)
        
        prompt = f"""You are the VP of Strategy at a competitive B2B SaaS company. Your rival (currently at {your_market_share:.1f}% market share, price ${your_price:.2f}/month) just changed their pricing by {price_change_percent:+.1f}%. You currently have {competitor_market_share:.1f}% share at ${competitor_price:.2f}/month. You are known for aggressive competitive moves and have $50M cash reserves. What is your response? Reply with valid JSON only: {{"action": "price_cut|wait|launch_campaign", "magnitude": 0.0-0.3, "reasoning": "brief explanation", "timing": "immediate|wait_2_weeks"}}"""
        
        try:
            response = self.client.messages.create(
                model="claude-sonnet-4-20250514",
                max_tokens=300,
                messages=[{"role": "user", "content": prompt}]
            )
            
            content = response.content[0].text.strip()
            if content.startswith("```"):
                content = content.split("```")[1]
                if content.startswith("json"):
                    content = content[4:]
            
            decision = json.loads(content)
            
            if decision.get("action") not in ["price_cut", "wait", "launch_campaign"]:
                decision["action"] = "price_cut"
            if not isinstance(decision.get("magnitude"), (int, float)):
                decision["magnitude"] = 0.1
            decision["magnitude"] = max(0, min(0.3, float(decision["magnitude"])))
            if not decision.get("reasoning"):
                decision["reasoning"] = "Strategic response to competitor pricing change."
            if decision.get("timing") not in ["immediate", "wait_2_weeks"]:
                decision["timing"] = "immediate"
            
            return decision
            
        except Exception as e:
            print(f"Claude API error: {e}")
            return self._fallback_decision(price_change_percent)
    
    def _fallback_decision(self, price_change_percent: float) -> dict:
        if price_change_percent > 0:
            return {
                "action": "price_cut",
                "magnitude": 0.10,
                "reasoning": f"Rival raised prices by {price_change_percent:.1f}%. This is our opportunity to capture market share with an aggressive 10% price cut.",
                "timing": "immediate"
            }
        else:
            return {
                "action": "wait",
                "magnitude": 0,
                "reasoning": f"Rival cut prices by {abs(price_change_percent):.1f}%. We'll hold steady and emphasize our value proposition rather than engage in a price war.",
                "timing": "wait_2_weeks"
            }
