# 🚀 GitHub Setup Guide for Nimbus Design System

This guide will help you upload your Nimbus Design System to GitHub.

## Prerequisites

- GitHub account
- Git installed on your computer
- Terminal/Command Line access

## Step 1: Create a New GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Fill in the details:
   - **Repository name:** `nimbus-design-system`
   - **Description:** "Google Cloud–inspired, AI-native, enterprise-grade design system"
   - **Visibility:** Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
4. Click **"Create repository"**

## Step 2: Prepare Your Local Directory

Open your terminal and navigate to the `nimbus-design-system` folder:

```bash
cd /path/to/nimbus-design-system
```

## Step 3: Initialize Git Repository

```bash
# Initialize git
git init

# Add all files
git add .

# Create your first commit
git commit -m "Initial commit: Nimbus Design System v1.0"
```

## Step 4: Connect to GitHub

Replace `YOUR_USERNAME` with your GitHub username:

```bash
# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/nimbus-design-system.git

# Verify the remote
git remote -v
```

## Step 5: Push to GitHub

```bash
# Push to main branch
git branch -M main
git push -u origin main
```

## Step 6: Verify on GitHub

1. Go to `https://github.com/YOUR_USERNAME/nimbus-design-system`
2. You should see:
   - ✅ README.md displayed on the homepage
   - ✅ All folders and files
   - ✅ Professional project structure

## Step 7: Set Up GitHub Pages (Optional)

To create a documentation website:

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", select **"Deploy from a branch"**
4. Choose **main** branch and **/ (root)** folder
5. Click **Save**

Your documentation will be available at:
`https://YOUR_USERNAME.github.io/nimbus-design-system/`

## Step 8: Add Topics (Optional)

Make your repository discoverable:

1. On your repository page, click **⚙️ (gear icon)** next to "About"
2. Add topics:
   - `design-system`
   - `design-tokens`
   - `tailwind`
   - `react`
   - `figma`
   - `ui-components`
   - `google-cloud`
   - `enterprise`
3. Click **Save changes**

## Step 9: Create a Release (Optional)

Tag your first version:

```bash
# Create a tag for v1.0
git tag -a v1.0 -m "Nimbus Design System v1.0 - Initial Release"

# Push the tag
git push origin v1.0
```

Then on GitHub:
1. Go to **Releases** → **Draft a new release**
2. Select tag **v1.0**
3. Title: **"v1.0 - Initial Release"**
4. Describe the features
5. Click **Publish release**

## Troubleshooting

### Authentication Issues

If you get authentication errors:

1. **Use Personal Access Token:**
   - Go to GitHub Settings → Developer settings → Personal access tokens
   - Generate new token with `repo` permissions
   - Use token as password when pushing

2. **Or use SSH:**
   ```bash
   git remote set-url origin git@github.com:YOUR_USERNAME/nimbus-design-system.git
   ```

### "Updates were rejected"

If the remote has changes:
```bash
git pull origin main --rebase
git push origin main
```

## Next Steps After Upload

1. ✅ Update `package.json` with your GitHub URL
2. ✅ Add screenshots to README
3. ✅ Create a CHANGELOG.md for version tracking
4. ✅ Set up branch protection rules
5. ✅ Add collaborators if needed

## File Checklist

Make sure all these files are in your repository:

- ✅ README.md
- ✅ DESIGN_SYSTEM_SPEC.md
- ✅ CONTRIBUTING.md
- ✅ package.json
- ✅ .gitignore
- ✅ PROJECT_STRUCTURE.md
- ✅ .github/workflows/ci.yml
- ✅ tokens/tokens.json
- ✅ tokens/tokens.css
- ✅ tokens/tailwind.config.js
- ✅ figma/README.md

## Repository Settings Recommendations

### General
- Enable **Issues** for bug tracking
- Enable **Discussions** for Q&A
- Add repository description and website URL

### Branches
- Set `main` as default branch
- Consider branch protection rules for main

### Actions
- GitHub Actions (CI) will run automatically on push

---

**Congratulations!** 🎉 Your Nimbus Design System is now on GitHub!

Share the link: `https://github.com/YOUR_USERNAME/nimbus-design-system`
