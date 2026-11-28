import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    {
      name: 'serve-public-subdirs',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/timetable' || req.url === '/GPAcalc') {
            res.writeHead(301, { Location: `${req.url}/` });
            res.end();
            return;
          }
          if (req.url === '/timetable/' || req.url?.startsWith('/timetable/?')) {
            req.url = req.url.replace('/timetable/', '/timetable/index.html');
          } else if (req.url === '/GPAcalc/' || req.url?.startsWith('/GPAcalc/?')) {
            req.url = req.url.replace('/GPAcalc/', '/GPAcalc/index.html');
          }
          next();
        });
      }
    }
  ],
  build: {
    rollupOptions: {
      input: {
        main: './index.html'
      }
    }
  }
});
