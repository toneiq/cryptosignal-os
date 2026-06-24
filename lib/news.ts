import Parser from "rss-parser";

import { sanitizeNewsText } from "@/lib/legal";
import { newsEvents } from "@/lib/mock-data";
import { getOpenAIClient } from "@/lib/openai";
import type { NewsEvent } from "@/lib/types";

const FEEDS = [
  "https://cointelegraph.com/rss",
  "https://www.coindesk.com/arc/outboundfeeds/rss/",
  "https://decrypt.co/feed"
];

type RssItem = {
  title?: string;
  link?: string;
  contentSnippet?: string;
  content?: string;
  isoDate?: string;
};

export async function scanNewsFeeds(): Promise<NewsEvent[]> {
  const parser = new Parser();

  try {
    const feeds = await Promise.allSettled(FEEDS.map((feed) => parser.parseURL(feed)));
    const items = feeds
      .flatMap((result) => (result.status === "fulfilled" ? result.value.items : []))
      .slice(0, 10) as RssItem[];

    if (!items.length) {
      return newsEvents;
    }

    const client = getOpenAIClient();
    if (!client) {
      return items.slice(0, 5).map((item, index) => ({
        id: `rss-${index}`,
        headline: sanitizeNewsText(item.title ?? "Untitled crypto market event"),
        source: "RSS ingestion",
        url: item.link ?? "#",
        affected_assets: inferAssets(`${item.title ?? ""} ${item.contentSnippet ?? ""}`),
        sentiment: "neutral",
        urgency: "medium",
        catalyst_type: "macro",
        ai_summary: sanitizeNewsText(item.contentSnippet ?? item.content ?? "RSS item ingested for analyst review."),
        confidence_score: 52,
        created_at: item.isoDate ?? new Date().toISOString()
      }));
    }

    const classified = await Promise.all(
      items.slice(0, 5).map(async (item, index) => {
        const text = sanitizeNewsText(`${item.title ?? ""}\n${item.contentSnippet ?? item.content ?? ""}`);
        const response = await client.chat.completions.create({
          model: "gpt-4o-mini",
          temperature: 0.1,
          messages: [
            {
              role: "system",
              content:
                "Classify crypto news for research only. Return compact JSON with affected_assets, sentiment, urgency, catalyst_type, confidence_score, ai_summary, possible_market_impact. Do not provide financial advice."
            },
            { role: "user", content: text }
          ],
          response_format: { type: "json_object" }
        });

        const parsed = JSON.parse(response.choices[0]?.message.content ?? "{}") as Partial<NewsEvent>;

        return {
          id: `rss-ai-${index}`,
          headline: sanitizeNewsText(item.title ?? "Untitled crypto market event"),
          source: "RSS + OpenAI classification",
          url: item.link ?? "#",
          affected_assets: parsed.affected_assets ?? inferAssets(text),
          sentiment: parsed.sentiment ?? "neutral",
          urgency: parsed.urgency ?? "medium",
          catalyst_type: parsed.catalyst_type ?? "macro",
          ai_summary:
            sanitizeNewsText(parsed.ai_summary ?? "News item classified for market intelligence review.") ||
            "News item classified for market intelligence review.",
          confidence_score: parsed.confidence_score ?? 60,
          created_at: item.isoDate ?? new Date().toISOString()
        } satisfies NewsEvent;
      })
    );

    return classified;
  } catch {
    return newsEvents;
  }
}

function inferAssets(value: string) {
  const upper = value.toUpperCase();
  return ["BTC", "ETH", "SOL", "LINK", "AAVE", "ARB", "OP", "TIA"].filter((symbol) =>
    upper.includes(symbol)
  );
}
