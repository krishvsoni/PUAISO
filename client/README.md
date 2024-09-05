## Run PUAISO Client

- run with npm
```bash
cd client
npm install
npm run dev
```


- run with docker

```bash
cd client
docker build -t puaiso-client .
docker run -p 5173:80 puaiso-client
```

### Port Fix

```bash
netstat -aon | findstr :5173
taskkill /PID <PID> /F
```
