# Deployment Guide

This guide covers deploying Terravive AI to various platforms.

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] `AUTH_SECRET` is a strong random string (32+ characters)
- [ ] `GROQ_API_KEY` is valid and active
- [ ] Build passes locally (`npm run build`)
- [ ] No sensitive data in code or committed files
- [ ] `.data/` directory is excluded from git (user data)

## Environment Variables

Required for production:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL_ID=llama-3.1-8b-instant
AUTH_SECRET=strong_random_secret_minimum_32_chars
```

Generate a secure `AUTH_SECRET`:
```bash
# Linux/Mac
openssl rand -base64 32

# Windows PowerShell
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | % {[char]$_})
```

## Platform-Specific Instructions

### Vercel (Recommended)

1. **Connect Repository**
   - Push code to GitHub/GitLab/Bitbucket
   - Import project in [Vercel Dashboard](https://vercel.com)

2. **Configure Environment Variables**
   - Go to Project Settings → Environment Variables
   - Add all required variables (see above)
   - Set for Production, Preview, and Development

3. **Deploy**
   - Vercel auto-detects Next.js
   - Deploys automatically on push to main branch
   - Preview deployments for pull requests

4. **Custom Domain** (Optional)
   - Add domain in Project Settings → Domains
   - Configure DNS as instructed

### Railway

1. **Create New Project**
   - Connect GitHub repository
   - Select "Deploy from GitHub repo"

2. **Configure**
   - Add environment variables in Variables tab
   - Build command: `npm run build`
   - Start command: `npm start`

3. **Deploy**
   - Railway auto-detects and deploys
   - Get public URL from project dashboard

### Render

1. **Create Web Service**
   - Connect GitHub repository
   - Build command: `npm install && npm run build`
   - Start command: `npm start`

2. **Environment Variables**
   - Add in Environment section
   - All variables are encrypted

3. **Deploy**
   - Render builds and deploys automatically
   - Free tier includes SSL certificates

### Docker Deployment

1. **Build Image**
   ```bash
   docker build -t terravive-next .
   ```

2. **Run Container**
   ```bash
   docker run -p 3000:3000 \
     -e GROQ_API_KEY=your_key \
     -e AUTH_SECRET=your_secret \
     -e GROQ_MODEL_ID=llama-3.1-8b-instant \
     terravive-next
   ```

3. **Docker Compose** (Optional)
   ```yaml
   version: '3.8'
   services:
     app:
       build: .
       ports:
         - "3000:3000"
       environment:
         - GROQ_API_KEY=${GROQ_API_KEY}
         - AUTH_SECRET=${AUTH_SECRET}
         - GROQ_MODEL_ID=${GROQ_MODEL_ID}
       volumes:
         - ./data:/app/.data
   ```

### Self-Hosted (Linux Server)

1. **Server Setup**
   ```bash
   # Install Node.js 18+
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs

   # Clone repository
   git clone <your-repo-url>
   cd terravive-next

   # Install dependencies
   npm install --production
   ```

2. **Build**
   ```bash
   npm run build
   ```

3. **Run with PM2** (Recommended)
   ```bash
   npm install -g pm2
   pm2 start npm --name "terravive" -- start
   pm2 save
   pm2 startup
   ```

4. **Nginx Reverse Proxy**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

5. **SSL with Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

## Post-Deployment

### Verify Deployment

1. **Health Check**
   - Visit your deployment URL
   - Test login/signup flow
   - Verify API routes work

2. **Monitor Logs**
   - Check for errors in platform logs
   - Monitor API usage (Groq)
   - Watch for authentication issues

3. **Performance**
   - Test page load times
   - Verify images/assets load
   - Check API response times

### Common Issues

**Build Fails**
- Check Node.js version (18+ required)
- Verify all dependencies install correctly
- Review build logs for specific errors

**Environment Variables Not Working**
- Ensure variables are set in platform dashboard
- Restart deployment after adding variables
- Check variable names match exactly

**Authentication Issues**
- Verify `AUTH_SECRET` is set consistently
- Check cookie settings (HTTPS required in production)
- Clear browser cookies and retry

**API Errors**
- Verify `GROQ_API_KEY` is valid
- Check API rate limits
- Review server logs for detailed errors

## Security Best Practices

1. **Never commit secrets** - Use environment variables
2. **Use HTTPS** - Always in production
3. **Rotate secrets** - Change `AUTH_SECRET` periodically
4. **Monitor access** - Review logs regularly
5. **Update dependencies** - Run `npm audit` regularly

## Maintenance

### Updates

```bash
# Pull latest changes
git pull origin main

# Install new dependencies
npm install

# Rebuild
npm run build

# Restart (if using PM2)
pm2 restart terravive
```

### Backup

- User data: Backup `.data/users.json` regularly
- Database: If migrating to database, set up automated backups
- Environment: Document all environment variables securely

---

For issues or questions, refer to the main README.md or contact the development team.
