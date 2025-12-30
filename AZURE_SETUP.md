# How to Get a Free Azure Client Key (Client ID)

To make the Microsoft Login work, you need a free "Client ID" from Microsoft. This allows your app to securely talk to Xbox services. It is 100% free.

## Step-by-Step Instructions

1. **Go to Azure Portal**
   - Open [https://portal.azure.com](https://portal.azure.com)
   - Sign in with your generic Microsoft account (same one you use for Xbox/Outlook).

2. **Open App Registrations**
   - In the top search bar, type `App registrations` and click the result.
   - Click the **+ New registration** button (top left).

3. **Create the App**
   - **Name**: Enter any name (e.g., "MyCloudGaming").
   - **Supported account types**: Select **"Accounts in any organizational directory (Any Microsoft Entra ID tenant - Multitenant) and personal Microsoft accounts (e.g. Skype, Xbox)"**.
     - *Crucial for Xbox login!*
   - **Redirect URI**:
     - Select **Single-page application (SPA)** from the dropdown.
     - Enter the URL where your app is running.
     - If running locally, usually: `http://localhost:8080` (Python) or `http://localhost:3000` (Node).
     - *Important: Check your browser address bar for the exact URL.*
   - Click **Register**.

4. **Copy the Client ID**
   - You will land on the "Overview" page.
   - Look for **Application (client) ID**. It looks like `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`.
   - **Copy this value.**

## Update Your Code

1. Open the file `auth.js` in your project folder.
2. Look for line 5:
   ```javascript
   clientId: 'YOUR_CLIENT_ID',
   ```
3. Replace `'YOUR_CLIENT_ID'` with the real ID you just copied.
   ```javascript
   clientId: 'a1b2c3d4-e5f6-7890-a1b2-c3d4e5f67890',
   ```
4. Save the file.
5. Refresh your app and click "Sign in with Microsoft". It should now work!

---
*Note: If you get a "Redirect URI mismatch" error, go back to Azure → Authentication (left menu) and ensure the URL in the error matches exactly what is in Azure.*
