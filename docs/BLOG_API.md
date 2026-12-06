# Blog API Documentation

This document describes the blog API for hasibventure.com, which allows automated publishing of blog posts with images.

## Base URL

```
https://hasibventure.com/api/blog
```

## Authentication

All write operations require a Bearer token in the Authorization header:

```
Authorization: Bearer YOUR_BLOG_API_TOKEN
```

The token is set via the `BLOG_API_TOKEN` environment variable.

## Environment Variables

### Required

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | Neon Postgres connection string | `postgres://user:pass@host/db?sslmode=require` |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob storage token | `vercel_blob_rw_...` |
| `BLOG_API_TOKEN` | API authentication token | `your-secure-random-token` |

### Optional

| Variable | Description | Default |
|----------|-------------|---------|
| `INDEXNOW_KEY` | IndexNow API key for Bing/Yandex | Auto-generated |

## API Endpoints

### Create Post

**POST** `/api/blog/posts`

Create a new blog post.

**Headers:**
```
Authorization: Bearer YOUR_BLOG_API_TOKEN
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Getting Started with Next.js 15",
  "slug": "getting-started-with-nextjs-15",
  "excerpt": "Learn how to build modern web applications...",
  "contentMarkdown": "# Introduction\n\nNext.js 15 brings...",
  "coverImage": "https://example.com/image.jpg",
  "coverAlt": "Next.js logo",
  "tags": ["nextjs", "react", "web-development"],
  "category": "Web Development",
  "metaTitle": "Getting Started with Next.js 15",
  "metaDescription": "Complete guide to Next.js 15",
  "keywords": ["nextjs", "react", "tutorial"],
  "faq": [
    {
      "question": "What is Next.js?",
      "answer": "Next.js is a React framework..."
    }
  ],
  "author": "Hasibul Hasan",
  "publishedAt": "2024-01-15T10:00:00Z",
  "status": "published"
}
```

**Fields:**
- `title` (required): Post title (max 255 chars)
- `slug` (required): URL-friendly slug (lowercase, hyphens only)
- `excerpt` (required): Short summary
- `contentMarkdown` (required): Full post content in Markdown
- `coverImage` (optional): Cover image URL
- `coverAlt` (optional): Cover image alt text
- `tags` (optional): Array of tags
- `category` (optional): Post category
- `metaTitle` (optional): SEO title (defaults to title)
- `metaDescription` (optional): SEO description (defaults to excerpt)
- `keywords` (optional): SEO keywords array
- `faq` (optional): FAQ items for schema markup
- `author` (optional): Author name (defaults to "Hasibul Hasan")
- `publishedAt` (optional): Publication date (ISO 8601)
- `status` (optional): "draft" or "published" (default: "draft")

**Response:**
```json
{
  "id": 1,
  "title": "Getting Started with Next.js 15",
  "slug": "getting-started-with-nextjs-15",
  "status": "published",
  "reading_time": 5,
  "created_at": "2024-01-15T10:00:00Z",
  ...
}
```

**cURL Example:**
```bash
curl -X POST https://hasibventure.com/api/blog/posts \
  -H "Authorization: Bearer YOUR_BLOG_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Post",
    "slug": "my-first-post",
    "excerpt": "This is my first blog post",
    "contentMarkdown": "# Hello World\n\nThis is the content...",
    "tags": ["introduction"],
    "status": "published"
  }'
```

---

### Update Post

**PUT** `/api/blog/posts/:slug`

Update an existing post. All fields are optional.

**Headers:**
```
Authorization: Bearer YOUR_BLOG_API_TOKEN
Content-Type: application/json
```

**Request Body:** (partial update)
```json
{
  "title": "Updated Title",
  "status": "published",
  "tags": ["updated", "new-tag"]
}
```

**cURL Example:**
```bash
curl -X PUT https://hasibventure.com/api/blog/posts/my-first-post \
  -H "Authorization: Bearer YOUR_BLOG_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "published",
    "publishedAt": "2024-01-15T14:00:00Z"
  }'
```

---

### Delete Post

**DELETE** `/api/blog/posts/:slug`

Delete a post permanently.

**Headers:**
```
Authorization: Bearer YOUR_BLOG_API_TOKEN
```

**cURL Example:**
```bash
curl -X DELETE https://hasibventure.com/api/blog/posts/my-first-post \
  -H "Authorization: Bearer YOUR_BLOG_API_TOKEN"
```

---

### Upload Image

**POST** `/api/blog/images`

Upload an image to Vercel Blob storage.

**Method 1: Upload from URL**

**Headers:**
```
Authorization: Bearer YOUR_BLOG_API_TOKEN
Content-Type: application/json
```

**Request Body:**
```json
{
  "url": "https://example.com/image.jpg"
}
```

**Response:**
```json
{
  "url": "https://blob.vercel-storage.com/abc123.jpg"
}
```

**cURL Example:**
```bash
curl -X POST https://hasibventure.com/api/blog/images \
  -H "Authorization: Bearer YOUR_BLOG_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com/image.jpg"}'
```

**Method 2: Upload file directly**

**Headers:**
```
Authorization: Bearer YOUR_BLOG_API_TOKEN
Content-Type: multipart/form-data
```

**cURL Example:**
```bash
curl -X POST https://hasibventure.com/api/blog/images \
  -H "Authorization: Bearer YOUR_BLOG_API_TOKEN" \
  -F "file=@/path/to/image.jpg"
```

---

### List Posts (Public)

**GET** `/api/blog/posts`

Get a paginated list of posts.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10, max: 50)
- `status` (optional): Filter by status (default: "published")
- `category` (optional): Filter by category
- `tag` (optional): Filter by tag
- `search` (optional): Search in title and excerpt

**Response:**
```json
{
  "posts": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 42,
    "totalPages": 5
  }
}
```

**cURL Example:**
```bash
# Get published posts
curl https://hasibventure.com/api/blog/posts

# Filter by category
curl "https://hasibventure.com/api/blog/posts?category=Web%20Development"

# Search posts
curl "https://hasibventure.com/api/blog/posts?search=nextjs"
```

---

## Setup Instructions

### 1. Database Setup (Neon)

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Navigate to your project → Storage tab
3. Click "Create Database" → Select "Neon Postgres"
4. Connect the database to your project
5. The `DATABASE_URL` environment variable will be automatically set

Alternatively, manually set up Neon:
1. Go to [Neon Console](https://console.neon.tech/)
2. Create a new project
3. Copy the connection string
4. Add to Vercel: Settings → Environment Variables
   - Name: `DATABASE_URL`
   - Value: `postgres://user:pass@host/db?sslmode=require`

### 2. Blob Storage Setup

1. In Vercel Dashboard → Storage tab
2. Click "Create Store" → Select "Blob"
3. Create a new Blob store
4. The `BLOB_READ_WRITE_TOKEN` will be automatically set

### 3. API Token Setup

Generate a secure random token:
```bash
openssl rand -base64 32
```

Add to Vercel:
- Settings → Environment Variables
- Name: `BLOG_API_TOKEN`
- Value: Your generated token

### 4. Initialize Database

Run the seed script once after deployment:
```bash
npx tsx scripts/seed-blog.ts
```

Or manually initialize via any API client:
1. Get a database connection
2. Run the CREATE TABLE queries from `lib/db.ts`

---

## SEO Setup

### Google Search Console

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add property: `hasibventure.com`
3. Verify ownership (DNS or file upload)
4. Submit sitemap:
   - URL: `https://hasibventure.com/sitemap.xml`
   - Go to Sitemaps → Add new sitemap → Submit

### Bing Webmaster Tools

1. Go to [Bing Webmaster Tools](https://www.bing.com/webmasters)
2. Add site: `hasibventure.com`
3. Verify ownership
4. Submit sitemap:
   - URL: `https://hasibventure.com/sitemap.xml`
   - Sitemaps → Submit Sitemap

### IndexNow (Optional)

IndexNow is automatically triggered when posts are published. To customize:

1. Generate a unique key:
   ```bash
   openssl rand -hex 32
   ```

2. Add to Vercel environment variables:
   - Name: `INDEXNOW_KEY`
   - Value: Your generated key

3. Update the key file:
   - Create `/public/{YOUR_KEY}.txt` with your key as content
   - Update the key reference in `/api/blog/indexnow/route.ts`

---

## Rate Limiting

The API implements basic rate limiting:
- 100 requests per minute per IP for authenticated endpoints
- 1000 requests per minute per IP for public endpoints

---

## Error Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request (validation error) |
| 401 | Unauthorized (missing or invalid token) |
| 404 | Not Found |
| 500 | Server Error |

---

## Automated Publishing Example

Here's a Python script to publish 5 posts daily:

```python
import requests
import os

API_URL = "https://hasibventure.com/api/blog"
API_TOKEN = os.environ["BLOG_API_TOKEN"]

def publish_post(post_data):
    headers = {
        "Authorization": f"Bearer {API_TOKEN}",
        "Content-Type": "application/json"
    }
    
    response = requests.post(
        f"{API_URL}/posts",
        headers=headers,
        json=post_data
    )
    
    return response.json()

def upload_image(image_url):
    headers = {
        "Authorization": f"Bearer {API_TOKEN}",
        "Content-Type": "application/json"
    }
    
    response = requests.post(
        f"{API_URL}/images",
        headers=headers,
        json={"url": image_url}
    )
    
    return response.json()["url"]

# Example usage
posts = [
    {
        "title": "10 Tips for Better React Code",
        "slug": "10-tips-better-react-code",
        "excerpt": "Improve your React development with these proven tips...",
        "contentMarkdown": "# Introduction\n\n...",
        "coverImage": "https://example.com/react-tips.jpg",
        "tags": ["react", "javascript", "tips"],
        "category": "Web Development",
        "status": "published"
    },
    # ... 4 more posts
]

for post in posts:
    # Upload cover image if from external URL
    if post.get("coverImage"):
        post["coverImage"] = upload_image(post["coverImage"])
    
    # Publish post
    result = publish_post(post)
    print(f"Published: {result['slug']}")
```

---

## Support

For issues or questions about the blog API:
- Email: mdhasibulhasan360@gmail.com
- WhatsApp: +880 1608-471414
