# USP Unstoppable - Deployment Guide

## Pre-Deployment Checklist

- [ ] All environment variables are set correctly
- [ ] Database has been initialized (`node scripts/setup-db.js`)
- [ ] Admin password hash is generated
- [ ] Sample data has been added (optional)
- [ ] All links have been tested locally
- [ ] Mobile responsiveness is verified

## Step 1: Prepare for Deployment

### Local Testing
```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Test all pages:
# - Home: http://localhost:3000
# - Players: http://localhost:3000/players
# - Matches: http://localhost:3000/matches
# - Admin: http://localhost:3000/admin/login
```

### Build Test
```bash
# Test production build locally
pnpm build
pnpm start
```

## Step 2: Set Up Vercel Project

### Create Vercel Project
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..." → "Project"
3. Import from Git (GitHub, GitLab, or Bitbucket)
4. Select the repository containing this project

### Configure Environment Variables
In Vercel Project Settings → Environment Variables:

```
DATABASE_URL = postgresql://...your neon url...
BLOB_READ_WRITE_TOKEN = your_vercel_blob_token
ADMIN_PASSWORD_HASH = $2a$10$...your bcrypt hash...
NEXTAUTH_SECRET = your_secret_key (use: openssl rand -base64 32)
NEXTAUTH_URL = https://your-domain.com
```

### Connect Integrations
1. Go to Project Settings → Integrations
2. Connect Neon (if not auto-detected)
3. Connect Vercel Blob (if available)

## Step 3: Deploy

### Automatic Deployment (Recommended)
```bash
# Just push to main branch
git add .
git commit -m "Production deployment"
git push origin main
```

Vercel will automatically:
- Build the project
- Run tests (if configured)
- Deploy to production

### Manual Deployment
```bash
# Using Vercel CLI
vercel deploy --prod
```

## Step 4: Post-Deployment

### Verify Deployment
1. Visit your production URL
2. Check all pages load correctly
3. Test admin login
4. Verify database connectivity
5. Test form submissions

### Add Custom Domain
1. Go to Vercel Project Settings → Domains
2. Add your custom domain (e.g., ustoppable.com)
3. Follow DNS configuration steps
4. Wait for SSL certificate (usually instant)

### Update Environment Variables (Production)
If you change NEXTAUTH_URL or other variables:
1. Update in Vercel Project Settings
2. Redeploy the project
3. Vercel will use new env vars automatically

## Step 5: Monitoring

### Set Up Monitoring
- ✅ Vercel has built-in analytics
- ✅ Check deployment logs in Vercel dashboard
- ✅ Monitor database usage in Neon dashboard
- ✅ Monitor storage usage in Vercel Blob dashboard

### Enable Analytics (Optional)
Vercel Analytics is already included in the code via `@vercel/analytics`. It works automatically in production.

## Troubleshooting Deployment

### Build Failures
**Error: "Module not found"**
- Solution: Clear node_modules and reinstall
  ```bash
  rm -rf node_modules pnpm-lock.yaml
  pnpm install
  ```

**Error: "Database connection failed"**
- Check `DATABASE_URL` is correct in Vercel settings
- Verify Neon database is running
- Check IP whitelist in Neon console

### Runtime Errors
**Error: "Cannot find module"**
- All dependencies must be in package.json
- Run `pnpm add` to install any missing packages
- Redeploy after updating dependencies

**Error: "ADMIN_PASSWORD_HASH undefined"**
- Verify environment variable is set in Vercel
- Redeploy after setting variables
- Check for typos in variable name

### Database Issues
**Error: "ECONNREFUSED"**
- Neon database may be sleeping
- "Wake up" the database in Neon console
- Or ensure Vercel region matches Neon region

## Rollback Procedure

If deployment has issues:

### Rollback to Previous Deployment
1. Go to Vercel Project → Deployments
2. Find the previous successful deployment
3. Click the menu (⋯) → Promote to Production
4. Verify the rollback is active

### Quick Manual Fix
1. Fix the bug locally
2. Commit and push to main
3. Vercel automatically redeploys
4. Monitor deployment progress

## Performance Optimization

### After Deployment
1. **Enable Caching**
   - Vercel automatically caches static assets
   - No additional configuration needed

2. **Monitor Performance**
   - Check Vercel Analytics dashboard
   - Monitor Web Vitals
   - Review database query performance

3. **Optimize Images**
   - Images are automatically optimized by Next.js
   - Add `priority` prop to above-the-fold images
   - Use proper image dimensions

### Database Optimization
- Indexes are already in place
- Monitor query performance in Neon
- Consider connection pooling if needed

## Scaling Considerations

### When You Need More Resources

**Database**
- Upgrade Neon plan for more storage/bandwidth
- Add replicas for read scaling
- Consider caching layer (Upstash Redis)

**Hosting**
- Vercel automatically scales
- Upgrade to Pro plan for higher limits
- No additional configuration needed

**Storage**
- Upgrade Vercel Blob plan for more space
- Implement image cleanup strategies
- Monitor usage regularly

## Maintenance

### Regular Tasks
- [ ] Monitor error logs weekly
- [ ] Check database usage
- [ ] Review user data for cleanup
- [ ] Update dependencies monthly
- [ ] Backup database regularly

### Monthly Review
```bash
# Update dependencies
pnpm update

# Test locally
pnpm dev
pnpm build

# Deploy
git push origin main
```

## Disaster Recovery

### Database Backup
Neon automatically backs up your database. To restore:
1. Contact Neon support with timestamp
2. They can restore to a specific point in time
3. No manual action needed for daily operations

### Code Backup
GitHub automatically backs up your code. To restore:
1. Revert commits in GitHub UI
2. Redeploy from Vercel
3. Or clone from GitHub locally and push again

## Security After Deployment

### Change Admin Password
1. Generate new bcrypt hash
2. Update `ADMIN_PASSWORD_HASH` in Vercel
3. Redeploy project
4. Login with new password

### Rotate Secrets
1. Generate new `NEXTAUTH_SECRET`
2. Update in Vercel environment variables
3. Redeploy (existing sessions will be invalid)

## Support Resources

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Neon Docs**: https://neon.tech/docs
- **NextAuth Docs**: https://next-auth.js.org

## Deployment Checklist Summary

```
Local Development:
  [ ] npm/pnpm install
  [ ] Set up .env.local
  [ ] pnpm dev (test all pages)
  [ ] pnpm build (test production build)

Vercel Setup:
  [ ] Create Vercel project
  [ ] Connect Git repository
  [ ] Set environment variables
  [ ] Connect integrations (Neon, Blob)

Deployment:
  [ ] Push to main branch (or git push)
  [ ] Monitor build progress
  [ ] Verify all pages load
  [ ] Test admin login
  [ ] Check database connectivity

Post-Deployment:
  [ ] Add custom domain
  [ ] Set up SSL certificate
  [ ] Configure DNS
  [ ] Monitor analytics
  [ ] Test in production
```

---

**Happy Deploying! 🚀**

Your USP Unstoppable website is ready for the world!
