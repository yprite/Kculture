# Korea Drama & Movie Intelligence API

Real-time Korean drama ratings, box office rankings, and streaming trends
for Netflix Korea and Wavve.

## What This Actor Does

- **Box Office**: Daily/weekly Korean movie rankings (Source: KOBIS)
- **Drama Ratings**: Live TV drama viewership data
- **Streaming Trends**: What's trending on Netflix Korea and Wavve

## Use Cases

- K-drama recommendation apps
- Entertainment research and analytics
- Content trend monitoring
- Building K-culture dashboards

## Input

| Field | Type | Description | Default |
|---|---|---|---|
| action | string | boxoffice / ratings / streaming | boxoffice |
| period | string | daily or weekly | daily |
| platform | string | netflix or wavve | netflix |
| limit | integer | Number of results (1-50) | 10 |

## Example Input

```json
{
  "action": "boxoffice",
  "period": "daily"
}
```

## Example Output

```json
{
  "success": true,
  "action": "boxoffice",
  "data": {
    "period": "daily",
    "movies": [
      {
        "rank": 1,
        "movieNm": "파묘",
        "movieNmEn": "Exhuma",
        "salesAmt": "2847392000",
        "audiCnt": "341821"
      }
    ]
  },
  "source": "KOBIS (kobis.or.kr)"
}
```

## Pricing

- $0.01 per API call
- First 10 calls free (trial)

## Data Sources

- Box Office: KOBIS (Korean Film Council) — official government data
- Drama Ratings: Naver Entertainment
- Streaming: FlixPatrol (Netflix), Wavve official
