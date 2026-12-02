# Room to Thrive on Azure App Service

This is the v7 site packaged to run on Azure App Service (Linux, Node 22 LTS).
No npm install is needed. The database is a SQLite file stored at
/home/data/room-to-thrive.db, which survives restarts and redeploys.
Migrations run automatically on start, and the library entries are loaded on the first start.

## Create the app (Azure portal)
1. Create a resource > Web App.
2. Publish: Code. Runtime stack: Node 22 LTS. Operating system: Linux.
3. Pricing plan: Free F1 (no cost) or Basic B1 (about $13/month, needed for a custom domain with HTTPS and "Always on").
4. After it is created: Settings > Configuration (or Environment variables) > add:
   - ADMIN_SETUP_CODE = a long phrase only you know
   - SCM_DO_BUILD_DURING_DEPLOYMENT = false
   - CANONICAL_HOST = autismsupport.app (after the custom domain works; redirects the azurewebsites.net address)
   - Optional: RESEND_API_KEY, EMAIL_FROM, EMAIL_REPLY_TO, OPENAI_API_KEY, DOCUMENT_KEY (32 random bytes, base64)
5. Startup command: npm start

## Upload the site
Azure Cloud Shell (Bash), after uploading this zip:
    az webapp deploy --resource-group <group> --name <app> --src-path room-to-thrive-azure.zip --type zip

## First sign-in
Open https://<app>.azurewebsites.net/admin, enter ADMIN_SETUP_CODE, then choose your username and password.
