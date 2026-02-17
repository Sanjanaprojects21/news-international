import { useState, useEffect } from "react";
import { formatDistanceToNow } from "date-fns";

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

export interface Article {
    title: string;
    category: string;
    time: string;
    img: string;
    link: string;
    description?: string;
    source?: string;
}

export const useNews = (countryCode: string = "us") => {
    const [news, setNews] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchNews = async () => {
            setLoading(true);
            setError(null);
            try {
                // Fetching latest news based on the selected country
                const response = await fetch(
                    `https://newsdata.io/api/1/latest?apikey=${API_KEY}&country=${countryCode}`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch news");
                }

                const data = await response.json();

                if (data.status !== "success") {
                    throw new Error(data.message || "Failed to fetch news");
                }

                const mappedNews: Article[] = data.results.map((item: any) => ({
                    title: item.title,
                    // content might be null, description might be null
                    category: item.category && item.category.length > 0
                        ? item.category[0].charAt(0).toUpperCase() + item.category[0].slice(1)
                        : "General",
                    time: item.pubDate ? formatDistanceToNow(new Date(item.pubDate), { addSuffix: true }) : "Just now",
                    img: item.image_url || "https://images.unsplash.com/photo-1504711434969-e33886168d5c?w=800&q=80", // Fallback image
                    link: item.link,
                    description: item.description,
                    source: item.source_id
                }));

                setNews(mappedNews);
            } catch (err: any) {
                setError(err.message);
                console.error("Error fetching news:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
    }, [countryCode]);

    return { news, loading, error };
};
