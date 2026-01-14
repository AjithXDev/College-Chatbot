import requests
import json
from bs4 import BeautifulSoup
from urllib.parse import urljoin

baseurl = ""
starturl = baseurl
outputfile = "websitescrap.json"

image_ext = [".jpg", ".jpeg", ".png", ".webp", ".gif"]


def is_img(url):
    url = url.lower()
    return any(url.endswith(ext) for ext in image_ext)


def is_html(url):
    return not is_img(url)


def scrap_page(url):
    print(f"scraping : {url}")

    # --- Fetch page ---
    try:
        response = requests.get(url, timeout=10)
        if response.status_code != 200:
            return None
    except Exception as e:
        print("Request error:", e)
        return None

    # --- Parse HTML safely ---
    try:
        soup = BeautifulSoup(response.text, "html.parser")
    except Exception as e:
        print("Parsing error at:", url)
        return None

    # --- Extract content ---
    text = soup.get_text(" ", strip=True)

    headings = {
        f"h{i}": [h.get_text(" ", strip=True) for h in soup.find_all(f"h{i}")]
        for i in range(1, 7)
    }

    paragraphs = [p.get_text(" ", strip=True) for p in soup.find_all("p")]

    list_items = [li.get_text(" ", strip=True) for li in soup.find_all("li")]

    images = list({
        urljoin(baseurl, img["src"])
        for img in soup.find_all("img", src=True)
    })

    links = []
    for tag in soup.find_all("a", href=True):
        full = urljoin(baseurl, tag["href"])
        if full.startswith(baseurl) and is_html(full):
            links.append(full)

    return {
        "url": url,
        "text": text,
        "headings": headings,
        "paragraphs": paragraphs,
        "list_items": list_items,
        "images": images,
        "links": list(set(links))
    }


def crawl(url):
    visited = set()
    queue = [url]
    result = []

    while queue:
        current = queue.pop(0)
        if current in visited:
            continue
        visited.add(current)

        if is_img(current):
            continue

        data = scrap_page(current)
        if not data:
            continue

        result.append(data)

        for link in data["links"]:
            if link not in visited:
                queue.append(link)

    return result


def save_json(data, file):
    with open(file, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=4, ensure_ascii=False)
    print("Saved:", file)


if __name__ == "__main__":
    data = crawl(starturl)
    save_json(data, outputfile)
    print("Total Pages Scrapped:", len(data))
