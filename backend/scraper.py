import asyncio

from crawl4ai import AsyncWebCrawler


MAX_SOURCES = 5


async def scrape_url(crawler, url):

    try:

        result = await crawler.arun(url)

        if not result.success:

            return {
                "success": False,
                "content": "",
                "error": getattr(
                    result,
                    "error_message",
                    "Crawl failed"
                )
            }

        markdown = result.markdown

        if hasattr(markdown, "raw_markdown"):
            markdown = markdown.raw_markdown

        content = str(markdown).strip() if markdown else ""

        if len(content) < 200:

            return {
                "success": False,
                "content": "",
                "error": "Page returned little or no useful content"
            }

        return {
            "success": True,
            "content": content,
            "error": None
        }

    except Exception as e:

        return {
            "success": False,
            "content": "",
            "error": str(e)
        }


async def scrape_sources_concurrently(
    unique_results,
    max_concurrency=3
):

    if not unique_results:
        return []

    # Never scrape more than 5 sources
    results_to_scrape = unique_results[:MAX_SOURCES]

    semaphore = asyncio.Semaphore(max_concurrency)

    async with AsyncWebCrawler() as crawler:

        async def fetch_item(item):

            async with semaphore:

                url = item.get("url")
                title = item.get(
                    "title",
                    "Source Document"
                )

                if not url:
                    return None

                page = await scrape_url(
                    crawler,
                    url
                )

                if page["success"]:

                    return {
                        "title": title,
                        "url": url,
                        "success": True,
                        "content": page["content"],
                        "error": None
                    }

                return {
                    "title": title,
                    "url": url,
                    "success": False,
                    "content": "",
                    "error": page["error"]
                }

        tasks = [
            fetch_item(item)
            for item in results_to_scrape
        ]

        outcomes = await asyncio.gather(
            *tasks,
            return_exceptions=True
        )

        successful_sources = []

        for outcome in outcomes:

            if (
                isinstance(outcome, dict)
                and outcome.get("success")
                and outcome.get("content")
            ):

                successful_sources.append({
                    "title": outcome["title"],
                    "url": outcome["url"],
                    "content": outcome["content"]
                })

        return successful_sources


def scrape(url):

    async def _single():

        async with AsyncWebCrawler() as crawler:

            return await scrape_url(
                crawler,
                url
            )

    return asyncio.run(_single())