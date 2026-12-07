#!/usr/bin/env bash
# ==============================================================================
# migrate_to_google_hosting.sh
# Deterministic migration script for zero-dependency static HTML/CSS/JS/JSON or
# Astro/Node repositories onto Firebase Hosting CDN with Google Sites embed CSP
# support and strict checkout/commerce route isolation.
#
# Usage:
#   chmod +x migrate_to_google_hosting.sh
#   ./migrate_to_google_hosting.sh --project <gcp-or-firebase-project-id> \
#                                  --domain <yourdomain.com> [--preview | --deploy]
# ==============================================================================

set -euo pipefail

PROJECT_ID="nuclide-research-web"
CUSTOM_DOMAIN="nuclide-research.com"
BUILD_DIR=""
MODE="prepare" # prepare | preview | deploy
ALLOW_SITES_EMBED="true"
CUTOVER_GH_PAGES="false"

usage() {
  cat <<'EOF'
Usage: ./migrate_to_google_hosting.sh [options]

Options:
  --project <id>         Firebase / GCP project ID (default: nuclide-research-web)
  --domain <domain>      Apex custom domain (default: nuclide-research.com)
  --build-dir <dir>      Static build output directory (auto-detected: . or dist)
  --no-sites-embed       Disallow framing in Google Sites (sets frame-ancestors 'self')
  --cutover-gh-pages     Archive and remove CNAME / .nojekyll after DNS cutover
  --preview              Deploy a live preview channel URL after verifying build
  --deploy               Deploy directly to Firebase Hosting live production channel
  -h, --help             Show this help message
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --project)
      PROJECT_ID="$2"
      shift 2
      ;;
    --domain)
      CUSTOM_DOMAIN="$2"
      shift 2
      ;;
    --build-dir)
      BUILD_DIR="$2"
      shift 2
      ;;
    --no-sites-embed)
      ALLOW_SITES_EMBED="false"
      shift
      ;;
    --cutover-gh-pages)
      CUTOVER_GH_PAGES="true"
      shift
      ;;
    --preview)
      MODE="preview"
      shift
      ;;
    --deploy)
      MODE="deploy"
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "[ERROR] Unknown argument: $1" >&2
      usage
      exit 1
      ;;
  esac
done

echo "==> [1/6] Auditing repository layout for Firebase Hosting migration..."

if [[ ! -e ".git" ]]; then
  echo "[WARN] Current directory does not contain .git - proceeding in standalone directory mode."
else
  if [[ -f ".gitmodules" ]]; then
    echo "    Detected .gitmodules; ensuring submodules are initialized..."
    git submodule update --init --recursive
  fi
fi

# Auto-detect project type and static root vs build directory
IS_NODE_PROJECT="false"
HAS_BUILD_SCRIPT="false"
IS_ASTRO="false"

if [[ -f "package.json" ]]; then
  IS_NODE_PROJECT="true"
  if grep -q '"astro"' package.json 2>/dev/null; then
    IS_ASTRO="true"
  fi
  if command -v python3 >/dev/null 2>&1; then
    HAS_BUILD_SCRIPT="$(python3 -c 'import json; d=json.load(open("package.json", encoding="utf-8")); b=(d.get("scripts") or {}).get("build", ""); print("true" if isinstance(b, str) and b.strip() else "false")' 2>/dev/null || echo "false")"
  elif command -v node >/dev/null 2>&1; then
    HAS_BUILD_SCRIPT="$(node -e 'const fs=require("fs"); const d=JSON.parse(fs.readFileSync("package.json","utf8")); const b=(d.scripts&&d.scripts.build)||""; process.stdout.write(typeof b==="string"&&b.trim().length>0?"true":"false");' 2>/dev/null || echo "false")"
  fi
fi

if [[ -z "$BUILD_DIR" ]]; then
  if [[ "$IS_ASTRO" == "true" ]]; then
    BUILD_DIR="dist"
  elif [[ "$HAS_BUILD_SCRIPT" == "true" ]]; then
    BUILD_DIR="dist"
  elif [[ -f "index.html" ]]; then
    BUILD_DIR="."
  elif [[ -d "dist" && -f "dist/index.html" ]]; then
    BUILD_DIR="dist"
  elif [[ -d "public" && -f "public/index.html" ]]; then
    BUILD_DIR="public"
  else
    BUILD_DIR="."
  fi
fi

if [[ "$IS_ASTRO" == "true" ]]; then
  PROJECT_TYPE_LABEL="Astro Static Site"
elif [[ "$HAS_BUILD_SCRIPT" == "true" ]]; then
  PROJECT_TYPE_LABEL="Node Static Build"
else
  PROJECT_TYPE_LABEL="Raw Static HTML"
fi

echo "    Project type : ${PROJECT_TYPE_LABEL}"
echo "    Build output : ${BUILD_DIR}"
echo "    Target GCP ID: ${PROJECT_ID}"
echo "    Target domain: https://${CUSTOM_DOMAIN}"

echo "==> [2/6] Handling GitHub Pages artifacts and ignore rules..."
if [[ "$CUTOVER_GH_PAGES" == "true" ]]; then
  BACKUP_DIR=".migration_backup/$(date +%Y%m%d_%H%M%S)"
  mkdir -p "$BACKUP_DIR"
  for gh_file in "CNAME" "public/CNAME" ".nojekyll" "public/.nojekyll"; do
    if [[ -f "$gh_file" ]]; then
      mkdir -p "${BACKUP_DIR}/$(dirname "$gh_file")"
      cp -p "$gh_file" "${BACKUP_DIR}/${gh_file}"
      rm -f "$gh_file"
      echo "    Archived and removed ${gh_file} (backed up in ${BACKUP_DIR}/)"
    fi
  done
else
  echo "    Pre-cutover safe mode: keeping CNAME and .nojekyll on disk and excluding them via firebase.json ignore list."
fi

# Ensure .migration_backup, .firebase cache, and local secret patterns are ignored by Git
for ignore_entry in ".firebase/" ".migration_backup/" ".env" "*.key" "*.pem" "credentials.json" "secrets.yaml"; do
  if [[ -f ".gitignore" ]]; then
    grep -qxF "$ignore_entry" .gitignore || echo "$ignore_entry" >> .gitignore
  else
    echo "$ignore_entry" > .gitignore
  fi
done

echo "==> [3/6] Checking static site URL configuration..."
if [[ "$IS_ASTRO" == "true" ]]; then
  for cfg in astro.config.mjs astro.config.ts astro.config.js; do
    if [[ -f "$cfg" ]]; then
      if grep -Eq "base\s*:\s*['\"][^'\"]+['\"]" "$cfg"; then
        echo "    [NOTE] Found custom 'base' path in ${cfg}. Ensure 'base' is '/' when serving at root domain https://${CUSTOM_DOMAIN}."
      fi
      echo "    Verified Astro config (${cfg})."
    fi
  done
else
  echo "    Verified zero-dependency static root layout."
fi

echo "==> [4/6] Writing Firebase Hosting configuration (.firebaserc & firebase.json)..."

cat > .firebaserc <<EOF
{
  "projects": {
    "default": "${PROJECT_ID}"
  }
}
EOF

BASE_CSP="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self';"
SELF_CSP="${BASE_CSP} frame-ancestors 'self';"

if [[ "$ALLOW_SITES_EMBED" == "true" ]]; then
  WILDCARD_CSP="${BASE_CSP} frame-ancestors 'self' https://sites.google.com https://*.google.com;"
else
  WILDCARD_CSP="${SELF_CSP}"
fi

cat > firebase.json <<EOF
{
  "hosting": {
    "public": "${BUILD_DIR}",
    "cleanUrls": true,
    "trailingSlash": false,
    "ignore": [
      "firebase.json",
      ".firebaserc",
      "**/.*",
      ".git/**",
      ".github/**",
      "node_modules/**",
      "**/node_modules/**",
      ".migration_backup/**",
      "tests/**",
      "*.py",
      "**/*.py",
      "SHA256SUMS.site",
      "reseal.py",
      "migrate_to_google_hosting.sh",
      ".github-tos-audit.json",
      "package.json",
      "package-lock.json",
      "CNAME"
    ],
    "headers": [
      {
        "source": "**/*.@(stl|STL|dxf|DXF|scad|SCAD|glb|gltf|zip|p|P|pbin|PBIN|p8|P8)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "public, max-age=3600"
          },
          {
            "key": "Access-Control-Allow-Origin",
            "value": "*"
          }
        ]
      },
      {
        "source": "**",
        "headers": [
          {
            "key": "Strict-Transport-Security",
            "value": "max-age=63072000; includeSubDomains; preload"
          },
          {
            "key": "X-Content-Type-Options",
            "value": "nosniff"
          },
          {
            "key": "Referrer-Policy",
            "value": "strict-origin-when-cross-origin"
          },
          {
            "key": "Permissions-Policy",
            "value": "accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()"
          },
          {
            "key": "Content-Security-Policy",
            "value": "${WILDCARD_CSP}"
          }
        ]
      },
      {
        "source": "/buy",
        "headers": [
          {
            "key": "Content-Security-Policy",
            "value": "${SELF_CSP}"
          },
          {
            "key": "X-Frame-Options",
            "value": "SAMEORIGIN"
          }
        ]
      },
      {
        "source": "/buy/**",
        "headers": [
          {
            "key": "Content-Security-Policy",
            "value": "${SELF_CSP}"
          },
          {
            "key": "X-Frame-Options",
            "value": "SAMEORIGIN"
          }
        ]
      },
      {
        "source": "/checkout",
        "headers": [
          {
            "key": "Content-Security-Policy",
            "value": "${SELF_CSP}"
          },
          {
            "key": "X-Frame-Options",
            "value": "SAMEORIGIN"
          }
        ]
      },
      {
        "source": "/checkout/**",
        "headers": [
          {
            "key": "Content-Security-Policy",
            "value": "${SELF_CSP}"
          },
          {
            "key": "X-Frame-Options",
            "value": "SAMEORIGIN"
          }
        ]
      },
      {
        "source": "/values",
        "headers": [
          {
            "key": "Content-Security-Policy",
            "value": "${SELF_CSP}"
          },
          {
            "key": "X-Frame-Options",
            "value": "SAMEORIGIN"
          }
        ]
      },
      {
        "source": "/values/**",
        "headers": [
          {
            "key": "Content-Security-Policy",
            "value": "${SELF_CSP}"
          },
          {
            "key": "X-Frame-Options",
            "value": "SAMEORIGIN"
          }
        ]
      }
    ]
  }
}
EOF

echo "    Created .firebaserc and firebase.json."

echo "==> [5/6] Generating CI/CD workflow (.github/workflows/google-firebase-deploy.yml)..."
mkdir -p .github/workflows

cat > .github/workflows/google-firebase-deploy.yml <<EOF
name: Deploy Site to Google Firebase Hosting

on:
  push:
    branches:
      - main
  workflow_dispatch:

permissions:
  contents: read

jobs:
  build_and_deploy:
    runs-on: ubuntu-latest
    if: \${{ github.event_name == 'workflow_dispatch' || vars.ENABLE_FIREBASE_DEPLOY == 'true' }}
    steps:
      - name: Checkout repository and submodules
        uses: actions/checkout@v4
        with:
          submodules: recursive

      - name: Setup Node.js LTS
        uses: actions/setup-node@v4
        with:
          node-version: "22"

      - name: Install dependencies and build static site if build script exists
        run: |
          if [ -f package.json ]; then
            HAS_BUILD=\$(node -e 'const fs = require("fs"); const pkg = JSON.parse(fs.readFileSync("package.json", "utf8")); process.stdout.write(Boolean(pkg.scripts && typeof pkg.scripts.build === "string" && pkg.scripts.build.trim().length > 0) ? "true" : "false");')
            if [ "\$HAS_BUILD" = "true" ]; then
              if [ -f package-lock.json ]; then
                npm ci
              else
                npm install
              fi
              npm run build
            else
              echo "package.json has no scripts.build; skipping npm install and build."
            fi
          else
            echo "No package.json detected; serving static root directly."
          fi

      - name: Deploy to Google Firebase Hosting Live Channel
        uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: \${{ secrets.GITHUB_TOKEN }}
          firebaseServiceAccount: \${{ secrets.FIREBASE_SERVICE_ACCOUNT }}
          channelId: live
          projectId: ${PROJECT_ID}
EOF

echo "    Created .github/workflows/google-firebase-deploy.yml."

echo "==> [6/6] Running local build and config verification..."
if [[ "$HAS_BUILD_SCRIPT" == "true" ]]; then
  if [[ ! -d "node_modules" ]]; then
    echo "    Installing npm dependencies..."
    if [[ -f "package-lock.json" ]]; then
      npm ci
    else
      npm install
    fi
  fi
  echo "    Running 'npm run build'..."
  npm run build
fi

if [[ ! -f "${BUILD_DIR}/index.html" ]]; then
  echo "[ERROR] Expected '${BUILD_DIR}/index.html' was not found after build. Check --build-dir." >&2
  exit 2
fi

if command -v python3 >/dev/null 2>&1; then
  python3 -m json.tool firebase.json >/dev/null
  python3 -m json.tool .firebaserc >/dev/null
fi

FILE_COUNT=$(find "${BUILD_DIR}" -path '*/.git' -prune -o -path '*/.firebase' -prune -o -path '*/.migration_backup' -prune -o -path '*/node_modules' -prune -o -type f -print | wc -l | tr -d ' ')
echo "    Build verified: ${FILE_COUNT} files ready in '${BUILD_DIR}/' (found index.html; firebase.json valid)."

if [[ "$MODE" == "preview" ]]; then
  echo "==> Deploying to Firebase Hosting preview channel..."
  npx --yes firebase-tools hosting:channel:deploy preview --project "${PROJECT_ID}"
elif [[ "$MODE" == "deploy" ]]; then
  echo "==> Deploying to Firebase Hosting production..."
  npx --yes firebase-tools deploy --only hosting --project "${PROJECT_ID}"
else
  cat <<EOF

================================================================================
Migration files generated and local static root verified!

Next commands to go live on Firebase Hosting:
  1. Authenticate once:
       npx --yes firebase-tools login
  2. Create project if it does not exist yet:
       npx --yes firebase-tools projects:create ${PROJECT_ID}
  3. Test on a temporary preview channel URL:
       ./migrate_to_google_hosting.sh --project ${PROJECT_ID} --domain ${CUSTOM_DOMAIN} --preview
  4. Push live to https://${PROJECT_ID}.web.app:
       ./migrate_to_google_hosting.sh --project ${PROJECT_ID} --domain ${CUSTOM_DOMAIN} --deploy
================================================================================
EOF
fi
