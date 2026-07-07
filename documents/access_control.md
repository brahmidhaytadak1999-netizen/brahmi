# Access Control & Permissions

## 1. User Roles Overview
Based on the organizational structure required to manage the platform effectively, the following roles and responsibilities are defined to ensure secure and structured access.

1. **Admin / Founder (Final Authority):** Full system access. Owns the final review and has the exclusive right to trigger the actual publishing of content to social media pages.
2. **Senior Marketing Manager:** Oversight role. Can view all drafts, provide feedback, access all dashboard analytics, and manage overall brand strategy.
3. **Social Media Manager:** Responsible for optimizing content (adding SEO/GEO/AEO hashtags), scheduling, and approving designs sent by the business/graphic teams before they reach the Founder.
4. **Graphic Designer:** Responsible for template creation, color/texture modifications, and interacting with the AI image generation tools within the studio.
5. **Video Editor:** Responsible for uploading and formatting video files (shorts, reels, highlights, AI avatars).

## 2. Permissions Matrix

| Feature / Module | Admin / Founder | Sr. Marketing Mgr | Social Media Mgr | Graphic Designer | Video Editor |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **System Settings & Integrations** | Full Access | View Only | No Access | No Access | No Access |
| **Analytics Dashboard** | Full Access | Full Access | Full Access | View Only | View Only |
| **Create/Edit Templates** | Yes | Yes | Yes | **Yes** | No |
| **Create/Edit Video Assets**| Yes | Yes | Yes | No | **Yes** |
| **Generate AI Text (Hashtags/Copy)** | Yes | Yes | **Yes** | No | No |
| **Generate AI Images/Backgrounds** | Yes | Yes | No | **Yes** | No |
| **Approval Workflow: Step 1 (Design)**| Approve | Approve | View | **Submit** | **Submit** |
| **Approval Workflow: Step 2 (Copy)** | Approve | Approve | **Submit** | View | View |
| **Final Publish to Social Media** | **YES** | No | No | No | No |
| **Manage Contact Us Data** | Full Access | View Only | No Access | No Access | No Access |

## 3. Access Security Policies
- **Principle of Least Privilege:** Users should only have access to the modules necessary to complete their specific job functions.
- **Session Management:** Automatic logouts after 30 minutes of inactivity for all roles to prevent unauthorized access.
- **Audit Logging:** Every state change in the approval workflow and every API publish event must be logged with a timestamp and the user ID of the person executing the action.
