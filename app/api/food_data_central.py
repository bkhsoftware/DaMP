import requests
import time
import random
from datetime import datetime, timedelta
from app.utils.config import API_KEY, API_BASE_URL

class RateLimiter:
    def __init__(self, max_calls, period=3600):
        self.max_calls = max_calls
        self.period = period
        self.calls = []

    def __call__(self):
        now = datetime.now()
        self.calls = [call for call in self.calls if call > now - timedelta(seconds=self.period)]
        if len(self.calls) >= self.max_calls:
            sleep_time = (self.calls[0] + timedelta(seconds=self.period) - now).total_seconds()
            time.sleep(sleep_time)
        self.calls.append(now)

rate_limiter = RateLimiter(1000)  # 1000 calls per hour

def retry_with_backoff(func):
    def wrapper(*args, **kwargs):
        max_retries = 5
        for attempt in range(max_retries):
            try:
                return func(*args, **kwargs)
            except Exception as e:
                if attempt == max_retries - 1:
                    raise
                sleep_time = (2 ** attempt) + random.uniform(0, 1)
                time.sleep(sleep_time)
    return wrapper

@retry_with_backoff
def fetch_food_data(query):
    rate_limiter()
    search_url = f'{BASE_URL}foods/search'
    params = {
        'api_key': API_KEY,
        'query': query,
        'pageSize': 200,
        'dataType': ['Foundation', 'SR Legacy'],
        'sortBy': 'dataType.keyword',
        'sortOrder': 'asc'
    }
    response = requests.get(search_url, params=params)
    response.raise_for_status()
    return response.json()

@retry_with_backoff
def fetch_food_details(fdc_id):
    rate_limiter()
    url = f"{BASE_URL}food/{fdc_id}"
    params = {'api_key': API_KEY}
    response = requests.get(url, params=params)
    response.raise_for_status()
    return response.json()

