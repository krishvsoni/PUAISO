## Run PUAISO Server

- run with npm
```bash
cd server
npm install
npm start
```


- run with docker

```bash
cd server
docker build -t puaiso-server .
docker run -p 3000:3000 --env-file .env puaiso-server
```

### Port Fix

```bash
netstat -aon | findstr :3000
taskkill /PID <PID> /F
```
