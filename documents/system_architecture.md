# System Architecture & Data Flow

## 1. Network Flow Diagram
The network topology ensures a secure, fast, and reliable user experience from the client device to the database and external integrations.

```mermaid
graph TD
    Client[User Browser] --> CDN[CDN / Cloudflare WAF]
    CDN --> LoadBalancer[Load Balancer]
    LoadBalancer --> Frontend[Frontend Web App - React/Next.js]
    LoadBalancer --> APIGateway[API Gateway - Node.js]
    
    APIGateway --> AuthSvc[Authentication Service]
    APIGateway --> DesignSvc[Design & Template Service]
    APIGateway --> PublishSvc[Social Media Publisher]
    APIGateway --> AnalyticsSvc[Dashboard Analytics Service]
    
    AuthSvc --> DB[(PostgreSQL)]
    DesignSvc --> DB
    AnalyticsSvc --> DB
    
    DesignSvc --> AIEngine[AI Generation API - OpenAI/Stable Diffusion]
    PublishSvc --> SocialAPIs[Facebook, Insta, X, TikTok, etc.]
```

## 2. Data Flow: Contact Us Process
How data moves when a user submits a query on the "Contact Us" page.

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend API
    participant Gmail SMTP
    participant Google Sheets API
    
    User->>Frontend: Fills form & clicks Submit
    Frontend->>Backend API: POST /api/contact (JSON data)
    Backend API->>Backend API: Validate Data (Email format, required fields)
    
    par Email Notification
        Backend API->>Gmail SMTP: Send Notification Email
        Gmail SMTP-->>Backend API: Success Response
    and Data Storage
        Backend API->>Google Sheets API: Append Row to Spreadsheet
        Google Sheets API-->>Backend API: Success Response
    end
    
    Backend API-->>Frontend: 200 OK (Success Message)
    Frontend-->>User: Show "Thank You" confirmation
```

## 3. Data Flow: Content Approval & Publishing
How a post moves from creation to live on social media.

```mermaid
stateDiagram-v2
    [*] --> DraftCreated: Graphic Designer creates template
    DraftCreated --> UnderReview: Sent to Business Manager
    UnderReview --> Optimization: Business Manager Approves
    Optimization --> FinalReview: Social Media Manager adds hashtags/copy
    FinalReview --> Published: Founder (Final Authority) Approves & Publishes
    FinalReview --> Optimization: Founder Rejects (Needs Changes)
    UnderReview --> DraftCreated: Business Manager Rejects
    Published --> [*]
```
