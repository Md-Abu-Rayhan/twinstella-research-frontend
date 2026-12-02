module.exports = {
  apps: [
    {
      name: "stellarox-web",
      script: "npm",
      args: "start",
      cwd: "/var/www/stellarox",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "production",
        PORT: 3005,
      },
    },
  ],
};
