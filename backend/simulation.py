import random
from datetime import datetime, timedelta
from typing import List, Dict, Any
from agents import CompetitorAgent

CUSTOMER_TWEETS = [
    "Just got hit with a price increase from @YourCompany. Ouch. 💸",
    "Switching to CompetitorCo after that price hike. Sorry @YourCompany!",
    "Really @YourCompany? A {change}% increase with no new features?",
    "Price sensitivity is real. Looking at alternatives to @YourCompany now.",
    "CompetitorCo just announced a sale. Timing couldn't be better.",
    "Anyone else notice @YourCompany's prices went up? Not happy.",
    "Evaluating @CompetitorCo after seeing @YourCompany's new pricing.",
    "Budget meeting tomorrow. @YourCompany price hike is on the agenda. 😬",
    "Our CFO is asking about alternatives to @YourCompany. Thanks, price increase.",
    "Love the product but the new pricing is making me reconsider @YourCompany",
]

POSITIVE_TWEETS = [
    "Sticking with @YourCompany despite the price change. Quality matters.",
    "@YourCompany still delivers the best value in the market.",
    "Compared alternatives. @YourCompany is still worth it.",
    "Price went up but so did the features. Fair trade @YourCompany",
]


class SimulationEngine:
    def __init__(self, price_change_percent: float):
        self.price_change_percent = price_change_percent
        self.start_date = datetime(2026, 7, 1)
        self.your_base_price = 100.0
        self.competitor_base_price = 95.0
        self.your_market_share = 45.0
        self.competitor_market_share = 35.0
        self.other_market_share = 20.0
        
        self.your_price = self.your_base_price * (1 + price_change_percent / 100)
        self.competitor_price = self.competitor_base_price
        
        self.timeline: List[Dict[str, Any]] = []
        self.competitor_decision = None
        self.agent = CompetitorAgent()
    
    def run(self) -> Dict[str, Any]:
        for day in range(1, 31):
            current_date = self.start_date + timedelta(days=day - 1)
            events = []
            
            if day == 1:
                events.append({
                    "type": "market_shift",
                    "message": f"You changed prices by {self.price_change_percent:+.1f}% (${self.your_base_price:.2f} → ${self.your_price:.2f})",
                    "date": current_date.isoformat()
                })
            
            if day <= 10:
                self._apply_initial_reaction(day, events, current_date)
            
            if day == 11:
                self._competitor_responds(events, current_date)
            
            if day > 11:
                self._apply_post_competitor_dynamics(day, events, current_date)
            
            if random.random() < 0.12:
                self._add_customer_tweet(events, current_date)
            
            self.timeline.append({
                "day": day,
                "date": current_date.isoformat(),
                "your_price": round(self.your_price, 2),
                "competitor_price": round(self.competitor_price, 2),
                "your_market_share": round(self.your_market_share, 2),
                "competitor_market_share": round(self.competitor_market_share, 2),
                "events": events
            })
        
        confidence_score = self._calculate_confidence()
        final_share = self.your_market_share
        verdict = self._determine_verdict(final_share)
        
        return {
            "timeline": self.timeline,
            "competitor_reasoning": self.competitor_decision["reasoning"] if self.competitor_decision else "No response",
            "competitor_action": self.competitor_decision["action"] if self.competitor_decision else "wait",
            "competitor_magnitude": self.competitor_decision["magnitude"] if self.competitor_decision else 0,
            "confidence_score": confidence_score,
            "final_market_share": round(final_share, 2),
            "initial_market_share": 45.0,
            "verdict": verdict
        }
    
    def _apply_initial_reaction(self, day: int, events: List[Dict], current_date: datetime):
        price_diff = self.your_price - self.competitor_price
        
        if price_diff > 10:
            churn = 0.3 + random.uniform(0, 0.3)
            self.your_market_share -= churn
            self.competitor_market_share += churn * 0.7
        elif price_diff > 5:
            churn = 0.15 + random.uniform(0, 0.15)
            self.your_market_share -= churn
            self.competitor_market_share += churn * 0.6
        elif price_diff < -5:
            gain = 0.2 + random.uniform(0, 0.2)
            self.your_market_share += gain
            self.competitor_market_share -= gain * 0.5
        else:
            fluctuation = random.uniform(-0.1, 0.1)
            self.your_market_share += fluctuation
        
        self.your_market_share = max(20, min(60, self.your_market_share))
        self.competitor_market_share = max(20, min(50, self.competitor_market_share))
    
    def _competitor_responds(self, events: List[Dict], current_date: datetime):
        self.competitor_decision = self.agent.decide_response(
            your_price=self.your_price,
            competitor_price=self.competitor_price,
            your_market_share=self.your_market_share,
            competitor_market_share=self.competitor_market_share,
            price_change_percent=self.price_change_percent
        )
        
        action = self.competitor_decision["action"]
        magnitude = self.competitor_decision["magnitude"]
        
        if action == "price_cut":
            old_price = self.competitor_price
            self.competitor_price = self.competitor_price * (1 - magnitude)
            events.append({
                "type": "competitor_move",
                "message": f"⚡ COMPETITOR ALERT: Price cut of {magnitude*100:.0f}% (${old_price:.2f} → ${self.competitor_price:.2f})",
                "date": current_date.isoformat()
            })
        elif action == "launch_campaign":
            events.append({
                "type": "competitor_move",
                "message": f"📢 COMPETITOR ALERT: Aggressive marketing campaign launched targeting your customers",
                "date": current_date.isoformat()
            })
        else:
            events.append({
                "type": "competitor_move",
                "message": f"👀 COMPETITOR INTEL: No immediate response detected. They're watching.",
                "date": current_date.isoformat()
            })
    
    def _apply_post_competitor_dynamics(self, day: int, events: List[Dict], current_date: datetime):
        if not self.competitor_decision:
            return
        
        action = self.competitor_decision["action"]
        magnitude = self.competitor_decision["magnitude"]
        price_diff = self.your_price - self.competitor_price
        
        if action == "price_cut":
            if price_diff > 15:
                churn = 0.4 + random.uniform(0, 0.3)
                self.your_market_share -= churn
                self.competitor_market_share += churn * 0.8
            elif price_diff > 8:
                churn = 0.25 + random.uniform(0, 0.2)
                self.your_market_share -= churn
                self.competitor_market_share += churn * 0.7
            elif price_diff > 0:
                churn = 0.1 + random.uniform(0, 0.15)
                self.your_market_share -= churn
                self.competitor_market_share += churn * 0.5
            else:
                fluctuation = random.uniform(-0.05, 0.1)
                self.your_market_share += fluctuation
        
        elif action == "launch_campaign":
            churn = 0.15 + random.uniform(0, 0.1)
            self.your_market_share -= churn
            self.competitor_market_share += churn * 0.6
        
        else:
            if self.price_change_percent > 0:
                recovery = random.uniform(0, 0.1)
                self.your_market_share += recovery
            else:
                gain = random.uniform(0.1, 0.25)
                self.your_market_share += gain
                self.competitor_market_share -= gain * 0.4
        
        self.your_market_share = max(20, min(60, self.your_market_share))
        self.competitor_market_share = max(20, min(50, self.competitor_market_share))
    
    def _add_customer_tweet(self, events: List[Dict], current_date: datetime):
        if self.price_change_percent > 5 and random.random() < 0.7:
            tweet = random.choice(CUSTOMER_TWEETS)
            tweet = tweet.replace("{change}", f"{abs(self.price_change_percent):.0f}")
        elif self.price_change_percent < -5 and random.random() < 0.6:
            tweet = random.choice(POSITIVE_TWEETS)
        else:
            tweet = random.choice(CUSTOMER_TWEETS + POSITIVE_TWEETS)
            tweet = tweet.replace("{change}", f"{abs(self.price_change_percent):.0f}")
        
        events.append({
            "type": "customer_sentiment",
            "message": tweet,
            "date": current_date.isoformat()
        })
    
    def _calculate_confidence(self) -> int:
        share_change = self.your_market_share - 45.0
        base_score = 50
        score = base_score + (share_change * 5)
        
        if self.competitor_decision and self.competitor_decision["action"] == "wait":
            score += 10
        
        return max(0, min(100, int(score)))
    
    def _determine_verdict(self, final_share: float) -> str:
        if final_share >= 43:
            return "Success"
        elif final_share >= 40:
            return "Risky Move"
        else:
            return "Failure"
