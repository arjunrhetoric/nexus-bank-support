# 🏦 Nexus Bank — Support Portal

A modern, dark-themed banking support web application built with React, Node.js/Express, and Docker.

---

## 📁 Project Structure

```
nexus-bank/
├── backend/
│   ├── server.js          # Express API server
│   ├── data/              # JSON file storage (auto-created)
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── components/    # Sidebar
│   │   ├── pages/         # Dashboard, Support
│   │   └── lib/api.js     # API client
│   ├── public/
│   ├── nginx.conf         # Reverse-proxy for API
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## 🚀 Quick Start (Local Dev)

### Option A — Docker Compose (recommended)

```bash
cd nexus-bank
docker compose up --build
```

- Frontend → http://localhost
- Backend API → http://localhost:5000/api

### Option B — Run services manually

```bash
# Terminal 1 — Backend
cd backend
npm install
node server.js        # listens on :5000

# Terminal 2 — Frontend
cd frontend
npm install
npm start             # listens on :3000 (proxies /api to :5000)
```

---

## 🌐 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/tickets` | List all tickets |
| GET | `/api/tickets/:id` | Get single ticket |
| POST | `/api/tickets` | Create ticket |
| PATCH | `/api/tickets/:id` | Update ticket |
| DELETE | `/api/tickets/:id` | Delete ticket |

### POST /api/tickets — Request Body
```json
{
  "subject": "Issue with login",
  "category": "Technical",
  "priority": "High",
  "message": "Cannot log into the portal"
}
```

---

## ☁️ Deploy to AWS EC2

### 1. Launch EC2 Instance
- AMI: Ubuntu 22.04 LTS
- Type: t2.micro (free tier) or t3.small
- Security Group: Allow inbound TCP 22 (SSH), 80 (HTTP), 5000 (optional)

### 2. SSH into instance and install Docker

```bash
ssh -i your-key.pem ubuntu@<EC2_PUBLIC_IP>

# Install Docker
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker ubuntu
newgrp docker

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" \
  -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### 3. Upload and run the app

```bash
# From your local machine — copy files to EC2
scp -i your-key.pem -r ./nexus-bank ubuntu@<EC2_PUBLIC_IP>:~/

# SSH back in and launch
ssh -i your-key.pem ubuntu@<EC2_PUBLIC_IP>
cd nexus-bank
docker compose up -d --build
```

### 4. Access the app
Open `http://<EC2_PUBLIC_IP>` in your browser.

### 5. (Optional) Set up HTTPS with Certbot
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d yourdomain.com
```

---

## 🔧 Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `5000` | Backend port |
| `NODE_ENV` | `production` | Node environment |
| `REACT_APP_API_URL` | `/api` | API base URL |

---

## 📦 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Lucide Icons |
| Styling | CSS Variables, custom dark theme |
| Backend | Node.js, Express |
| Storage | Local JSON (drop-in MongoDB ready) |
| Server | Nginx (reverse proxy) |
| Deploy | Docker, Docker Compose |

---

## 🗄️ Upgrading to MongoDB

1. Add `mongoose` to backend: `npm install mongoose`
2. Set `MONGO_URI=mongodb://mongo:27017/nexusbank` in docker-compose env
3. Replace `readTickets`/`writeTickets` helpers in `server.js` with Mongoose models
4. Add a `mongo` service to `docker-compose.yml`
